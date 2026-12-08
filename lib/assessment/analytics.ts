// Funnel events to Vercel Web Analytics (the gtag shim in index.html).
// Never an answer: only which screen was reached. The medicines screen is never recorded or sent anywhere.
type EventName =
  | "selfcheck_started"
  | "screen_answered"
  | "checkpoint_reached"
  | "email_submitted"
  | "result_viewed"
  | "waitlist_joined"
  | "selfcheck_abandoned";

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: EventName, params?: EventParams): void {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", name, params);
  }
}
