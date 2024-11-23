
/**
 * When generating the static webpages, the code has to be compiled.
 * Gatsby does server side compilation, which causes problems with some code that's expecting to run
 * in a browser. A call to this function can be used as a guard for browser-only functionality.
 * @returns true if running in browser, false otherwise (such as when building the static site)
 */
export function isBrowser(): boolean {
    return typeof window !== "undefined"
}

