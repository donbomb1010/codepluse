export const SITE_CONFIG = {
  brandName: 'CodePulse',
  tagline: 'Structured Programming, DSA & Live Practice Platform',
  // Override VITE_SITE_URL in Vercel when migrating from codepluse.vercel.app to codepulse domain
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || 'https://codepluse.vercel.app',
  githubUrl: 'https://github.com/donbomb1010/codepluse',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'gadarashyam227@gmail.com'
};

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
}
