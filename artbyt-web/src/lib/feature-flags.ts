/**
 * Server-side feature flags.
 *
 * Flags are read from environment variables at request time. Note that pages
 * using static generation/ISR bake the flag value in at build time, so
 * toggling a flag in production requires a rebuild/redeploy.
 */

/** Shop is disabled unless SHOP_ENABLED is explicitly "true". */
export function isShopEnabled(): boolean {
  return process.env.SHOP_ENABLED === "true";
}