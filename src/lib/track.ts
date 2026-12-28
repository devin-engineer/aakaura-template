/**
 * Typed analytics hooks. No-ops today: wire Meta Pixel / CAPI, GA4 or GTM here later.
 * Event names and payloads follow what KSHM fires (docs/KSHM-SPEC.md § Tracking hooks).
 */

type Content = { id: string; quantity: number };

export type TrackEvents = {
  PageView: { path: string };
  ViewContent: { currency: "INR"; value: number; content_ids: string[]; contents: Content[]; content_type: "product" };
  AddToCart: { currency: "INR"; value: number; content_ids: string[]; contents: Content[]; content_type: "product" };
  Search: { search_string: string };
  InitiateCheckout: { currency: "INR"; value: number; num_items: number; contents: Content[] };
  Purchase: { currency: "INR"; value: number; order_id: string; contents: Content[] };
};

export type TrackEventName = keyof TrackEvents;

type Sink = <E extends TrackEventName>(event: E, payload: TrackEvents[E], eventId: string) => void;

const sinks: Sink[] = [];

/** Register a destination (e.g. `(e, p, id) => window.fbq?.('track', e, p, { eventID: id })`). */
export function addTrackingSink(sink: Sink) {
  sinks.push(sink);
}

export function track<E extends TrackEventName>(event: E, payload: TrackEvents[E]) {
  const eventId = `${event}_${typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Date.now()}`;
  for (const s of sinks) s(event, payload, eventId);
  if (process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_DEBUG_TRACKING === "1") {
    console.debug("[track]", event, payload, eventId);
  }
}
