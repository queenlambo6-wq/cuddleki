import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSitemapXml, buildRobotsTxt } from './scripts/generate-seo.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONTACT_EMAIL = 'crushandcuddlecatsadopt@gmail.com';
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const PORT = Number(process.env.PORT) || 3001;
const DATA_DIR = path.join(__dirname, 'data');
const DIST_DIR = path.join(__dirname, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });

function appendRecord(fileName, record) {
  const filePath = path.join(DATA_DIR, fileName);
  let records = [];
  if (fs.existsSync(filePath)) {
    try {
      records = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (!Array.isArray(records)) records = [];
    } catch {
      records = [];
    }
  }
  records.unshift(record);
  fs.writeFileSync(filePath, JSON.stringify(records, null, 2), 'utf-8');
  return record;
}

function readRecords(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(filePath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function forwardToEmail(payload, originHeader) {
  try {
    const response = await fetch(FORMSUBMIT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: originHeader || `http://localhost:${PORT}`,
        Referer: `${originHeader || `http://localhost:${PORT}`}/`,
      },
      body: JSON.stringify(payload),
    });
    const text = await response.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = { raw: text };
    }
    const ok = response.ok && (json?.success === 'true' || json?.success === true || response.status === 200);
    return { forwarded: ok, status: response.status, response: json };
  } catch (err) {
    return { forwarded: false, error: err?.message || 'Forward failed' };
  }
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.post('/api/reservations', async (req, res) => {
  const body = req.body || {};
  const fullName = String(body.fullName || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const cityState = String(body.cityState || '').trim();

  if (!fullName || !email || !phone || !cityState) {
    return res.status(400).json({ ok: false, error: 'Please complete all required fields.' });
  }

  const refCode = body.refCode || `CC-RES-${Math.floor(100000 + Math.random() * 900000)}`;
  const record = {
    refCode,
    type: 'reservation',
    submittedAt: new Date().toISOString(),
    catId: body.catId || null,
    catName: body.catName || 'General Adoption Application',
    catBreed: body.catBreed || '',
    adoptionFee: body.adoptionFee || null,
    fullName,
    email,
    phone,
    cityState,
    deliveryMethod: body.deliveryMethod || 'Flight Nanny / Sanctuary Pickup',
    housingType: body.housingType || '',
    hasOtherPets: body.hasOtherPets || '',
    vetNamePhone: body.vetNamePhone || '',
    message: String(body.message || '').trim(),
  };

  appendRecord('reservations.json', record);

  const forwardResult = await forwardToEmail(
    {
      _subject: `New Kitten Reservation [${refCode}] - ${record.catName}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: email,
      Reference_Code: refCode,
      Kitten: record.catBreed ? `${record.catName} (${record.catBreed}${record.catId ? `, ${record.catId}` : ''})` : record.catName,
      Adoption_Fee: record.adoptionFee ? `$${record.adoptionFee}` : 'TBD',
      Applicant_Name: fullName,
      Applicant_Email: email,
      Applicant_Phone: phone,
      Location: cityState,
      Preferred_Delivery: record.deliveryMethod,
      Housing: record.housingType,
      Other_Pets: record.hasOtherPets,
      Vet_Reference: record.vetNamePhone || 'Not provided',
      Notes: record.message || 'No additional notes',
      Submitted_At: record.submittedAt,
    },
    req.headers.origin
  );

  return res.json({
    ok: true,
    refCode,
    recipientEmail: CONTACT_EMAIL,
    emailForwarded: forwardResult.forwarded,
    savedLocally: true,
    submission: record,
  });
});

app.post('/api/messages', async (req, res) => {
  const body = req.body || {};
  const source = String(body.source || 'contact-form').trim();
  const fullName = String(body.fullName || '').trim() || (source === 'live-chat' ? 'Live Chat Visitor' : '');
  const email = String(body.email || '').trim() || (source === 'live-chat' ? 'Not provided (Live Chat)' : '');
  const message = String(body.message || '').trim();

  if (!message || (source !== 'live-chat' && (!fullName || !email))) {
    return res.status(400).json({ ok: false, error: 'Please fill out the required fields.' });
  }

  const refCode = body.refCode || `CC-${source === 'live-chat' ? 'CHAT' : 'MSG'}-${Math.floor(100000 + Math.random() * 900000)}`;
  const record = {
    refCode,
    type: source === 'live-chat' ? 'live-chat' : 'message',
    submittedAt: new Date().toISOString(),
    fullName,
    email,
    phone: String(body.phone || '').trim(),
    kittenOfInterest: String(body.kittenOfInterest || 'General Inquiry').trim(),
    subject: String(body.subject || (source === 'live-chat' ? 'Live Chat Message' : 'Website Contact Message')).trim(),
    message,
  };

  appendRecord('messages.json', record);

  const emailPayload = {
    _subject: `New ${source === 'live-chat' ? 'Live Chat' : 'Website'} Message [${refCode}] - ${record.subject}`,
    _template: 'table',
    _captcha: 'false',
    Reference_Code: refCode,
    Source: source === 'live-chat' ? 'Website Live Chat' : 'Website Contact Form',
    Sender_Name: fullName,
    Sender_Email: email,
    Sender_Phone: record.phone || 'Not provided',
    Kitten_Of_Interest: record.kittenOfInterest,
    Topic: record.subject,
    Message: message,
    Submitted_At: record.submittedAt,
  };
  if (email.includes('@')) {
    emailPayload._replyto = email;
  }

  const forwardResult = await forwardToEmail(emailPayload, req.headers.origin);

  return res.json({
    ok: true,
    refCode,
    recipientEmail: CONTACT_EMAIL,
    emailForwarded: forwardResult.forwarded,
    savedLocally: true,
    submission: record,
  });
});

app.get('/api/submissions', (_req, res) => {
  res.json({
    ok: true,
    recipientEmail: CONTACT_EMAIL,
    reservations: readRecords('reservations.json'),
    messages: readRecords('messages.json'),
  });
});

app.get('/sitemap.xml', (req, res) => {
  const host = req.get('x-forwarded-host') || req.get('host');
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const siteUrl = process.env.SITE_URL || (host ? `${proto}://${host}` : 'https://www.crushandcuddlescatsadoption.com');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(buildSitemapXml(siteUrl));
});

app.get('/robots.txt', (req, res) => {
  const host = req.get('x-forwarded-host') || req.get('host');
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  const siteUrl = process.env.SITE_URL || (host ? `${proto}://${host}` : 'https://www.crushandcuddlescatsadoption.com');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(buildRobotsTxt(siteUrl));
});

app.use(
  express.static(DIST_DIR, {
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

app.get('*', (req, res) => {
  if (path.extname(req.path)) {
    return res.status(404).end();
  }
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Crush & Cuddles server running at http://localhost:${PORT}/`);
  console.log(`Direct reservations & messages -> ${CONTACT_EMAIL} & ${DATA_DIR}`);
});
