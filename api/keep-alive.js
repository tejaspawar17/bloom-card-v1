const DEFAULT_SUPABASE_URL = 'https://ssxskxgwmvecfmjhjrfj.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_6Fq9MqjVa-X0UaibdbWnWQ_u-DQq3pA';

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const supabaseUrl =
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    DEFAULT_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    DEFAULT_SUPABASE_ANON_KEY;

  const checkedAt = new Date().toISOString();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/cards?select=id&limit=1`, {
      method: 'GET',
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      signal: controller.signal,
    });

    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'HEAD') {
      return res.status(200).end();
    }

    return res.status(200).json({
      ok: response.ok,
      status: response.status,
      checkedAt,
    });
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'HEAD') {
      return res.status(200).end();
    }

    return res.status(200).json({
      ok: false,
      error: error?.name === 'AbortError' ? 'timeout' : String(error?.message || error),
      checkedAt,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
