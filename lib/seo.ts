export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.believerssoftware.com"
).replace(/\/$/, "");

export const SITE_NAME = "Believers Software";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Believers Software — Full-Service Web & Digital Growth Agency",
};
