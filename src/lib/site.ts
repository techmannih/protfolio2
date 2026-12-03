const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = new URL(
  configuredUrl || "https://techmannih.vercel.app",
).origin;
