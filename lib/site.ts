// The site's public address, used for link previews (og:image), the sitemap
// and robots.txt. Order of preference:
//   1. NEXT_PUBLIC_SITE_URL, if you set it (use this once you have a real domain)
//   2. The address Vercel provides automatically while building
//   3. The Vercel address below, for any production build
//   4. localhost, for local development
const FALLBACK_PRODUCTION_URL = "https://almumtaaz.vercel.app";

function clean(url: string) {
  const withProtocol = /^https?:\/\//.test(url) ? url : `https://${url}`;
  return withProtocol.replace(/\/+$/, "");
}

export const SITE_URL: string = process.env.NEXT_PUBLIC_SITE_URL
  ? clean(process.env.NEXT_PUBLIC_SITE_URL)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? clean(process.env.VERCEL_PROJECT_PRODUCTION_URL)
  : process.env.NODE_ENV === "production"
  ? FALLBACK_PRODUCTION_URL
  : "http://localhost:3000";
