/** Set NEXT_PUBLIC_SITE_URL to the real domain before going live. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
