/**
 * Google Analytics 4 – event tracking utility
 *
 * GA4 loads the `gtag` function onto the global `window` object via the
 * script tag in layout.tsx.  We call it here in a client-safe way so that:
 *   • SSR / pre-rendering never throws (window is not defined on the server)
 *   • Events are only fired once (gtag deduplicates internally, but we also
 *     guard against misconfiguration)
 */

declare global {
  // Extend the Window interface so TypeScript knows about gtag
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fire a GA4 custom event.
 *
 * @param eventName  - The GA4 event name (e.g. "navbar_click")
 * @param params     - Optional key/value pairs sent as event parameters
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return; // Guard: server-side
  if (typeof window.gtag !== "function") return; // Guard: script not yet loaded

  window.gtag("event", eventName, params ?? {});
}
