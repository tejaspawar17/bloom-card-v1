import fs from 'fs';
import path from 'path';

let cachedHtml = null;

function loadBaseHtml() {
  if (cachedHtml !== null) return cachedHtml;
  let htmlPath = path.join(process.cwd(), 'dist', 'index.html');
  if (!fs.existsSync(htmlPath)) {
    htmlPath = path.join(process.cwd(), 'index.html');
  }
  cachedHtml = fs.readFileSync(htmlPath, 'utf8');
  return cachedHtml;
}

export default async function handler(req, res) {
  // Always allow GET or HEAD for social crawler requests
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const rawCardParam = req.query.card ?? req.query.id ?? '';
    const rawCardId = Array.isArray(rawCardParam) ? rawCardParam[0] : rawCardParam;
    const cardId = String(rawCardId || '').trim();
    const hasCardParam = Boolean(cardId || req.query.d || req.query.preview === 'recipient');

    const host = req.headers['x-forwarded-host'] || req.headers.host || 'bloom-card-v1.vercel.app';
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const baseUrl = `${proto}://${host}`;

    const canonicalUrl = cardId
      ? `${baseUrl}/c/${encodeURIComponent(cardId)}`
      : req.query.d || req.query.preview === 'recipient'
        ? `${baseUrl}/?preview=recipient`
        : `${baseUrl}/`;

    let html = loadBaseHtml();

    if (hasCardParam) {
      const recipientTitle = 'A Sealed Keepsake For You 💌';
      const recipientDesc = 'A personal 3D keepsake created for you. Tap to open.';
      const recipientImage = `${baseUrl}/og-receiver.png?v=2`;
      const recipientImageAlt = 'A sealed 3D Bloom keepsake envelope waiting to be opened';

      // Replace Open Graph, primary, and Twitter metadata tags for shared cards
      html = html
        .replace(/<title>.*?<\/title>/gi, `<title>${recipientTitle}</title>`)
        .replace(/<meta\s+name="title"\s+content=".*?"\s*\/?>/gi, `<meta name="title" content="${recipientTitle}" />`)
        .replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/gi, `<meta name="description" content="${recipientDesc}" />`)
        .replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/gi, `<meta property="og:url" content="${canonicalUrl}" />`)
        .replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/gi, `<meta property="og:title" content="${recipientTitle}" />`)
        .replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/gi, `<meta property="og:description" content="${recipientDesc}" />`)
        .replace(/<meta\s+property="og:image"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image" content="${recipientImage}" />`)
        .replace(/<meta\s+property="og:image:secure_url"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image:secure_url" content="${recipientImage}" />`)
        .replace(/<meta\s+property="og:image:alt"\s+content=".*?"\s*\/?>/gi, `<meta property="og:image:alt" content="${recipientImageAlt}" />`)
        .replace(/<meta\s+name="twitter:url"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:url" content="${canonicalUrl}" />`)
        .replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:title" content="${recipientTitle}" />`)
        .replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:description" content="${recipientDesc}" />`)
        .replace(/<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/gi, `<meta name="twitter:image" content="${recipientImage}" />`);
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400');

    if (req.method === 'HEAD') {
      return res.status(200).end();
    }

    return res.status(200).send(html);
  } catch (error) {
    console.error('SSR preview metadata handler error:', error);
    return res.status(500).send('Internal Server Error');
  }
}
