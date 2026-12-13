export type TrackEventName = "phone_click" | "viber_click" | "facebook_click" | "gallery_open" | "gallery_navigate";

type TrackParams = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Provider-agnostic event hook. Nothing is sent anywhere unless an analytics
 * tool that reads `window.dataLayer` or listens for `vs:track` is added later.
 */
export function trackEvent(name: TrackEventName, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer?.push({ event: name, ...params });
    window.dispatchEvent(new CustomEvent("vs:track", { detail: { name, ...params } }));
  } catch {
    // Tracking must never interfere with navigation.
  }
}
