import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseCatsFromSource, parseBreedsFromSource } from './generate-seo.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://www.crushandcuddlescatsadoption.com').replace(/\/+$/, '');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRouteHtml(baseHtml, { routePath, title, description, ogImage, jsonLd, noscriptHtml }) {
  const canonicalUrl = `${SITE_URL}${routePath}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`);
  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(title)}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`);
  html = html.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${escapeHtml(fullOgImage)}">`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${escapeHtml(title)}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(title)}">`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(description)}">`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${escapeHtml(fullOgImage)}">`);

  if (jsonLd) {
    const ldBlock = `  <script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>\n</head>`;
    html = html.replace('</head>', ldBlock);
  }

  if (noscriptHtml) {
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>\n${noscriptHtml}\n  </noscript>`);
  }

  return html;
}

function writeStaticRoute(routePath, html) {
  const cleanRel = routePath.replace(/^\/+|\/+$/g, '');
  if (!cleanRel) return;
  const targetDir = path.join(DIST_DIR, cleanRel);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

const baseHtmlPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');
const cats = parseCatsFromSource();
const breeds = parseBreedsFromSource();
let generated = 0;

// 1. Core static routes
const coreRoutes = [
  {
    routePath: '/breeds',
    title: '14 Pedigree Cat Breeds Guide ($400 Kittens) | Crush & Cuddles',
    description: `Compare all ${breeds.length} pedigree cat breeds available for $400 adoption at Crush & Cuddles: Ragdoll, Maine Coon, Bengal, British Shorthair, Siberian, Persian, Sphynx, Russian Blue, Siamese, Abyssinian, Devon Rex, Khao Manee, Savannah & Munchkin.`,
    ogImage: '/img/gatitos/lion.jpg',
  },
  {
    routePath: '/adoption-process',
    title: '4-Step Kitten Adoption Process & Nationwide Flight Nanny Delivery | Crush & Cuddles',
    description: 'Simple 4-step adoption process with live video meet, veterinary health check, Austin TX sanctuary pickup, or white-glove in-cabin Flight Nanny delivery across 48 states & Canada.',
    ogImage: '/img/gatitos/norman.jpg',
  },
  {
    routePath: '/health-guarantee',
    title: '1-Year Genetic Health Guarantee & Vaccinations | Crush & Cuddles Cats Adoption',
    description: 'Every $400 kitten includes a written 1-Year Congenital & Genetic Health Guarantee (HCM, PKD, SMA, PRA), core FVRCP vaccines, FeLV/FIV negative tests, ISO microchip & 30-day pet insurance.',
    ogImage: '/img/gatitos/teddy.jpg',
  },
  {
    routePath: '/matchmaker',
    title: 'Cat Breed Matchmaker Quiz — Find Your Perfect Kitten | Crush & Cuddles',
    description: 'Take our 60-second cat breed matchmaker quiz to discover the ideal hypoallergenic, cuddly, or playful $400 kitten for your lifestyle.',
    ogImage: '/img/gatitos/munchkin-doug.jpg',
  },
  {
    routePath: '/reviews',
    title: 'Happy Tails & Verified Adopter Reviews (4.9★) | Crush & Cuddles Cats Adoption',
    description: 'Read verified 5-star reviews from 350+ happy families across 48 states who adopted healthy pedigree kittens from Crush & Cuddles.',
    ogImage: '/img/gatitos/jackie.jpg',
  },
  {
    routePath: '/faq',
    title: 'Kitten Adoption FAQ, Health Guarantee & Delivery Guide | Crush & Cuddles',
    description: 'Answers to frequently asked questions about our $400 adoption package, nationwide Flight Nanny delivery, hypoallergenic breeds, and kitten care.',
    ogImage: '/img/gatitos/norman.jpg',
  },
  {
    routePath: '/contact',
    title: 'Contact & Reserve a Kitten Directly | Crush & Cuddles Cats Adoption',
    description: 'Reserve a $400 pedigree kitten or send a direct message right on our website to crushandcuddlecatsadopt@gmail.com, or chat on WhatsApp +1 (742) 372-2077.',
    ogImage: '/img/gatitos/norman.jpg',
  },
  {
    routePath: '/sitemap',
    title: `Website Sitemap — All ${breeds.length} Breeds & ${cats.length} Kittens ($400) | Crush & Cuddles`,
    description: `Complete HTML sitemap and directory of all ${breeds.length} pedigree kitten breeds, all ${cats.length} available $400 kittens, adoption guides, and XML sitemap at Crush & Cuddles Cats Adoption.`,
    ogImage: '/img/gatitos/norman.jpg',
  },
];

for (const route of coreRoutes) {
  const html = renderRouteHtml(baseHtml, route);
  writeStaticRoute(route.routePath, html);
  generated++;
}

// 2. All 14 Breed landing pages
for (const breed of breeds) {
  const breedCats = cats.filter(c => c.breedSlug === breed.id);
  const routePath = `/breeds/${breed.id}`;
  const title = `${breed.name} Kittens for Adoption ($400) — ${breedCats.length} Available | Crush & Cuddles`;
  const description = `Adopt healthy, home-raised ${breed.name} kittens for $400 at Crush & Cuddles Cats Adoption. ${breedCats.length} available now with core vaccines, ISO microchip, 1-Year Genetic Health Guarantee & nationwide delivery.`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${breed.name} Kittens for Adoption ($400)`,
    description,
    url: `${SITE_URL}${routePath}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: breedCats.length,
      itemListElement: breedCats.map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${c.name} — ${c.breed} Kitten ($${c.adoptionFee})`,
        url: `${SITE_URL}/kitten/${c.slug}`,
      })),
    },
  };
  const noscriptHtml = `    <main style="max-width:900px;margin:2rem auto;padding:1rem;font-family:sans-serif;line-height:1.6;">
      <h1>${escapeHtml(breed.name)} Kittens for Adoption ($400) — ${breedCats.length} Available</h1>
      <p>${escapeHtml(description)}</p>
      <ul>
        ${breedCats.map(c => `<li><a href="/kitten/${escapeHtml(c.slug)}">${escapeHtml(c.name)} — ${escapeHtml(c.age)} ${escapeHtml(c.gender)} ${escapeHtml(c.breed)} (${escapeHtml(c.color)}) — $${c.adoptionFee}</a></li>`).join('\n        ')}
      </ul>
      <p><a href="/">Back to all ${cats.length} kittens</a> | <a href="/sitemap">Full Sitemap</a></p>
    </main>`;

  const html = renderRouteHtml(baseHtml, {
    routePath,
    title,
    description,
    ogImage: breed.bannerImage || '/img/gatitos/norman.jpg',
    jsonLd,
    noscriptHtml,
  });
  writeStaticRoute(routePath, html);
  generated++;
}

// 3. All 68 Individual Kitten Profile pages
for (const cat of cats) {
  const routePath = `/kitten/${cat.slug}`;
  const title = `Adopt ${cat.name} — ${cat.breed} Kitten ($${cat.adoptionFee}) | Crush & Cuddles`;
  const description = `Meet ${cat.name}, an available ${cat.age} ${cat.gender} ${cat.breed} kitten (${cat.color}) for $${cat.adoptionFee} at Crush & Cuddles Cats Adoption. Vaccinated, microchipped, FeLV/FIV negative & 1-Year Genetic Health Guarantee.`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${cat.name} — ${cat.breed} Kitten`,
    description,
    sku: cat.id,
    category: `${cat.breed} Kitten Adoption`,
    image: `${SITE_URL}${cat.image}`,
    brand: {
      '@type': 'Brand',
      name: 'Crush & Cuddles Cats Adoption',
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}${routePath}`,
      priceCurrency: 'USD',
      price: String(cat.adoptionFee),
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Crush & Cuddles Cats Adoption',
      },
    },
  };
  const noscriptHtml = `    <main style="max-width:900px;margin:2rem auto;padding:1rem;font-family:sans-serif;line-height:1.6;">
      <h1>Adopt ${escapeHtml(cat.name)} — ${escapeHtml(cat.breed)} Kitten ($${cat.adoptionFee})</h1>
      <p>${escapeHtml(description)}</p>
      <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)} ${escapeHtml(cat.breed)} kitten" width="400" height="400" />
      <p>Contact: <a href="mailto:crushandcuddlecatsadopt@gmail.com">crushandcuddlecatsadopt@gmail.com</a> | WhatsApp: +1 (742) 372-2077</p>
      <p><a href="/breeds/${escapeHtml(cat.breedSlug)}">More ${escapeHtml(cat.breed)} Kittens</a> | <a href="/sitemap">Full Sitemap</a></p>
    </main>`;

  const html = renderRouteHtml(baseHtml, {
    routePath,
    title,
    description,
    ogImage: cat.image,
    jsonLd,
    noscriptHtml,
  });
  writeStaticRoute(routePath, html);
  generated++;
}

console.log(`Pre-rendered ${generated} static SEO HTML pages inside dist/ for ${SITE_URL}`);
