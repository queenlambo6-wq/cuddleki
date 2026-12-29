import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const DEFAULT_SITE_URL = (process.env.SITE_URL || 'https://www.crushandcuddlescatsadoption.com').replace(/\/+$/, '');
const TODAY = new Date().toISOString().split('T')[0];

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function parseCatsFromSource() {
  const catsSource = fs.readFileSync(path.join(ROOT_DIR, 'src/data/cats.ts'), 'utf-8');
  const blocks = catsSource.split(/\n  \{\s*\n\s*id:/).slice(1);
  return blocks.map(raw => {
    const block = '  {\n    id:' + raw;
    const get = (key) => {
      const m = block.match(new RegExp(`${key}:\\s*"([^"]+)"`));
      return m ? m[1] : '';
    };
    const feeMatch = block.match(/adoptionFee:\s*(\d+)/);
    const id = get('id');
    const name = get('name');
    const breed = get('breed');
    const breedSlug = get('breedSlug');
    const color = get('color');
    const gender = get('gender');
    const age = get('age');
    const image = get('image');
    const slug = `${slugify(name)}-${slugify(id)}`;
    return {
      id,
      name,
      breed,
      breedSlug,
      color,
      gender,
      age,
      image,
      adoptionFee: feeMatch ? Number(feeMatch[1]) : 400,
      slug,
    };
  }).filter(c => c.id && c.name);
}

export function parseBreedsFromSource() {
  const breedsSource = fs.readFileSync(path.join(ROOT_DIR, 'src/data/breeds.ts'), 'utf-8');
  const blocks = breedsSource.split(/\n  \{\s*\n\s*id:/).slice(1);
  return blocks.map(raw => {
    const block = '  {\n    id:' + raw;
    const get = (key) => {
      const m = block.match(new RegExp(`${key}:\\s*"([^"]+)"`));
      return m ? m[1] : '';
    };
    return {
      id: get('id'),
      name: get('name'),
      tagline: get('tagline'),
      bannerImage: get('bannerImage'),
    };
  }).filter(b => b.id && b.name);
}

export function buildSitemapXml(siteUrl = DEFAULT_SITE_URL) {
  const baseUrl = siteUrl.replace(/\/+$/, '');
  const cats = parseCatsFromSource();
  const breeds = parseBreedsFromSource();

  const staticPages = [
    { loc: '/', changefreq: 'daily', priority: '1.0', image: '/img/gatitos/norman.jpg', imageTitle: 'Crush & Cuddles Cats Adoption — Pedigree Kittens for Adoption ($400)' },
    { loc: '/breeds', changefreq: 'weekly', priority: '0.9', image: '/img/gatitos/lion.jpg', imageTitle: '14 Pedigree Cat Breeds Guide — Crush & Cuddles' },
    { loc: '/adoption-process', changefreq: 'monthly', priority: '0.8' },
    { loc: '/health-guarantee', changefreq: 'monthly', priority: '0.8' },
    { loc: '/matchmaker', changefreq: 'monthly', priority: '0.8' },
    { loc: '/reviews', changefreq: 'weekly', priority: '0.85' },
    { loc: '/faq', changefreq: 'monthly', priority: '0.8' },
    { loc: '/contact', changefreq: 'monthly', priority: '0.85' },
    { loc: '/sitemap', changefreq: 'weekly', priority: '0.75' },
  ];

  const entries = [];

  for (const page of staticPages) {
    let imageBlock = '';
    if (page.image) {
      imageBlock = `\n    <image:image>\n      <image:loc>${escapeXml(baseUrl + page.image)}</image:loc>\n      <image:title>${escapeXml(page.imageTitle)}</image:title>\n    </image:image>`;
    }
    entries.push(
`  <url>
    <loc>${escapeXml(baseUrl + page.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${imageBlock}
  </url>`
    );
  }

  // Dedicated breed landing URLs with all matching kitten images
  for (const breed of breeds) {
    const breedCats = cats.filter(c => c.breedSlug === breed.id);
    const imagesXml = breedCats
      .map(
        c => `
    <image:image>
      <image:loc>${escapeXml(baseUrl + c.image)}</image:loc>
      <image:title>${escapeXml(`${c.name} — ${c.breed} Kitten for Adoption ($${c.adoptionFee})`)}</image:title>
      <image:caption>${escapeXml(`${c.name} is an available ${c.age} ${c.gender} ${c.breed} (${c.color}) kitten at Crush & Cuddles Cats Adoption.`)}</image:caption>
    </image:image>`
      )
      .join('');

    entries.push(
`  <url>
    <loc>${escapeXml(`${baseUrl}/breeds/${breed.id}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>${imagesXml}
  </url>`
    );
  }

  // Individual kitten profile URLs
  for (const cat of cats) {
    entries.push(
`  <url>
    <loc>${escapeXml(`${baseUrl}/kitten/${cat.slug}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl + cat.image)}</image:loc>
      <image:title>${escapeXml(`Adopt ${cat.name} — ${cat.breed} Kitten ($${cat.adoptionFee})`)}</image:title>
      <image:caption>${escapeXml(`${cat.name}, ${cat.age} ${cat.gender} ${cat.breed} kitten (${cat.color}), vaccinated, microchipped, 1-year health guarantee.`)}</image:caption>
    </image:image>
  </url>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;
}

export function buildRobotsTxt(siteUrl = DEFAULT_SITE_URL) {
  const baseUrl = siteUrl.replace(/\/+$/, '');
  return `# Crush & Cuddles Cats Adoption — Robots Policy
User-agent: *
Allow: /
Disallow: /api/

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /img/

Sitemap: ${baseUrl}/sitemap.xml
`;
}

export function buildLlmsTxt(siteUrl = DEFAULT_SITE_URL) {
  const baseUrl = siteUrl.replace(/\/+$/, '');
  const cats = parseCatsFromSource();
  const breeds = parseBreedsFromSource();
  const breedLines = breeds.map(b => {
    const count = cats.filter(c => c.breedSlug === b.id).length;
    return `- [${b.name} Kittens (${count} available, $400)](${baseUrl}/breeds/${b.id}): ${b.tagline}`;
  }).join('\n');

  return `# Crush & Cuddles Cats Adoption

> Ethical, home-raised pedigree kitten & cat adoption sanctuary in Austin, TX with nationwide Flight Nanny and ground courier delivery across 48 US states & Canada. All ${cats.length} available kittens across ${breeds.length} breeds have a flat $400 adoption fee including core vaccinations, ISO microchip, negative FeLV/FIV test, starter kit, 30-day pet insurance, and a written 1-Year Congenital & Genetic Health Guarantee.

## Contact
- Website: ${baseUrl}/
- Email: crushandcuddlecatsadopt@gmail.com
- WhatsApp: +1 (742) 372-2077
- Sitemap: ${baseUrl}/sitemap.xml

## Core Pages
- [Adoptable Kittens (${cats.length})](${baseUrl}/)
- [14 Pedigree Cat Breeds Guide](${baseUrl}/breeds)
- [4-Step Adoption Process & Nationwide Delivery](${baseUrl}/adoption-process)
- [1-Year Genetic Health Guarantee](${baseUrl}/health-guarantee)
- [Kitten Matchmaker Quiz](${baseUrl}/matchmaker)
- [Verified Adopter Reviews (4.9/5 from 350+ families)](${baseUrl}/reviews)
- [Adoption FAQ & Care](${baseUrl}/faq)
- [Contact & Reserve Directly](${baseUrl}/contact)
- [Full HTML Sitemap](${baseUrl}/sitemap)

## Available Kitten Breeds ($400)
${breedLines}
`;
}

// Run directly from CLI
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const sitemapXml = buildSitemapXml(DEFAULT_SITE_URL);
  const robotsTxt = buildRobotsTxt(DEFAULT_SITE_URL);
  const llmsTxt = buildLlmsTxt(DEFAULT_SITE_URL);

  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf-8');

  const urlCount = (sitemapXml.match(/<url>/g) || []).length;
  const imgCount = (sitemapXml.match(/<image:image>/g) || []).length;
  console.log(`Generated public/sitemap.xml (${urlCount} URLs, ${imgCount} image entries), public/robots.txt, and public/llms.txt for ${DEFAULT_SITE_URL}`);
}
