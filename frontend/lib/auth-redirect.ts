const DEFAULT_NEXT = "/dashboard";

// Only allow same-origin relative paths. Anything else ("@evil.com",
// "//evil.com", "/\evil.com", "https://evil.com") would let an attacker turn
// our auth callback into an open redirect once appended to the origin.
export function safeNextPath(next: string | null): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return DEFAULT_NEXT;
  }
  return next;
}

export function loginErrorUrl(origin: string, message: string): string {
  return `${origin}/login?error=${encodeURIComponent(message)}`;
}
