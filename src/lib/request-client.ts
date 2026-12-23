/** Buyer IP as seen by Vercel: first x-forwarded-for entry, then x-real-ip. */
export function clientIpFromRequest(request: Request): string | undefined {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || undefined;
}

export function userAgentFromRequest(request: Request): string | undefined {
  return request.headers.get("user-agent")?.trim().slice(0, 512) || undefined;
}
