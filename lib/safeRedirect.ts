// Open-redirect protection: a callbackUrl is accepted ONLY if it is a
// same-site relative path such as "/reservation?x=1".
// Rejected: "https://evil.com", "//evil.com", "/\evil.com", "javascript:..." etc.
export function safeCallbackUrl(raw: unknown, fallback = "/"): string {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > 500) return fallback;
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) return fallback;
  // control characters (newlines, tabs) could be used to smuggle a different URL
  if (/[\u0000-\u001f]/.test(raw)) return fallback;
  try {
    // Parse against a dummy origin: if the origin changes, it was not a plain path.
    const parsed = new URL(raw, "http://sakura.local");
    if (parsed.origin !== "http://sakura.local") return fallback;
    return parsed.pathname + parsed.search + parsed.hash;
  } catch {
    return fallback;
  }
}

// Where each role lands after login (and when a logged-in user opens /login)
export function homeForRole(role: "USER" | "ADMIN" | "STAFF" | string | undefined): string {
  if (role === "ADMIN") return "/admin";
  if (role === "STAFF") return "/staff";
  return "/dashboard";
}
