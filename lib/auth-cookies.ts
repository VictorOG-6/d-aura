/** Seconds until JWT expiry, with a minimum so browsers accept the cookie. */
export function tokenMaxAgeSeconds(exp: number): number {
  const remaining = exp - Math.floor(Date.now() / 1000);
  return Math.max(60, remaining);
}