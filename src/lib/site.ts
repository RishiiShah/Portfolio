/** The canonical site URL. Override with NEXT_PUBLIC_SITE_URL in the environment. */
export function getSiteUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env) return env.startsWith("http") ? env.replace(/\/$/, "") : `https://${env}`;
  return "https://rishabhshah.vercel.app";
}

/**
 * Normalize a string for metadata output: turn dashes into plain ASCII
 * punctuation and collapse whitespace, so titles and descriptions stay clean
 * across search engines and social previews.
 */
export function sanitizeForMeta(input: string): string {
  return input
    .replace(/\s[—–]\s/g, ", ")
    .replace(/[—–]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}
