type AnalyticsEvent = {
  name: string;
  payload?: Record<string, unknown>;
  consented: boolean;
};

const eventBuffer: AnalyticsEvent[] = [];

export function trackEvent(name: string, payload: Record<string, unknown> = {}, consented = false) {
  eventBuffer.push({ name, payload, consented });
  if (process.env.NODE_ENV !== "production") {
    console.debug(`[analytics] ${name}`, payload, consented ? "consented" : "anonymous");
  }
}

export function flushEvents() {
  const snapshot = [...eventBuffer];
  eventBuffer.length = 0;
  return snapshot;
}
