const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

export const SITE_URL = new URL(
  configuredUrl ||
    (productionDomain
      ? `https://${productionDomain}`
      : "http://localhost:3000"),
).origin;
