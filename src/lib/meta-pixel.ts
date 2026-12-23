/** Browser-side Meta pixel helpers (pixel base is loaded by components/MetaPixel on money pages). */

type Fbq = (...args: unknown[]) => void;

export function trackPixelEvent(
  eventName: string,
  params: Record<string, string | number>,
  eventId: string,
) {
  if (typeof window === "undefined") return;
  const fbq = (window as Window & { fbq?: Fbq }).fbq;
  fbq?.("track", eventName, params, { eventID: eventId });
}

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match?.[1] ? decodeURIComponent(match[1]) : undefined;
}

/** `_fbc` / `_fbp` first-party cookies set by the pixel (fbc only after an ad click with fbclid). */
export function readMetaCookies(): { fbc?: string; fbp?: string } {
  return { fbc: readCookie("_fbc"), fbp: readCookie("_fbp") };
}
