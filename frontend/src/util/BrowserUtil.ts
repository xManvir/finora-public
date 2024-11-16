
/**
 * When generating the static webpages, the code has to be run.
 * Can be used as a guard for browser-only functionality
 * @returns true if running in browser, false otherwise (such as when building the static site)
 */
export function isBrowser(): boolean {
    return typeof window !== "undefined"
}

