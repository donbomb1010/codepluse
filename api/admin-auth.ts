import crypto from 'node:crypto';

interface ReqLike {
  method?: string;
  body?: { action?: string; password?: string; token?: string };
  headers?: Record<string, string | string[] | undefined>;
}

interface ResLike {
  status: (code: number) => ResLike;
  json: (data: unknown) => void;
}

function signToken(secret: string, expiresAt: number): string {
  const payload = `admin:${expiresAt}`;
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifyToken(secret: string, token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const [, expStr] = payload.split(':');
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig));
  } catch {
    return false;
  }
}

export default function handler(req: ReqLike, res: ResLike) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET || adminPassword;

  if (!adminPassword || !sessionSecret) {
    res.status(503).json({
      configured: false,
      authenticated: false,
      error:
        'Admin authentication is not configured yet. Set ADMIN_PASSWORD (and optional ADMIN_SESSION_SECRET) in your Vercel project environment variables.'
    });
    return;
  }

  if (req.method === 'GET') {
    const authHeader = req.headers?.authorization;
    const raw = Array.isArray(authHeader) ? authHeader[0] : authHeader || '';
    const token = raw.replace(/^Bearer\s+/i, '').trim();
    const valid = token ? verifyToken(sessionSecret, token) : false;
    res.status(valid ? 200 : 401).json({ configured: true, authenticated: valid });
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const body = req.body || {};
  const submitted = String(body.password || '');
  const a = Buffer.from(submitted);
  const b = Buffer.from(adminPassword);
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!match) {
    res.status(401).json({ configured: true, authenticated: false, error: 'Invalid admin password.' });
    return;
  }

  const expiresAt = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const token = signToken(sessionSecret, expiresAt);
  res.status(200).json({ configured: true, authenticated: true, token, expiresAt });
}
