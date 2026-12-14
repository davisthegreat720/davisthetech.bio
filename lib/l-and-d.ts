// L&D (learning and development) area: password-protected study guides.
// The password lives only in the LD_PASSWORD environment variable on Vercel.

export const LD_COOKIE = "ld_session"
export const LD_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export type Guide = {
  slug: string
  title: string
  description: string
  file: string
  updated: string
}

export const guides: Guide[] = [
  {
    slug: "aigeo",
    title: "AIGeo technical interview review",
    description:
      "Identity, endpoint, networking, Terraform, automation, observability, SaaS and MCP walkthroughs with flows, terms and troubleshooting.",
    file: "aigeo-review.html",
    updated: "2026-12-14",
  },
]

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug)
}

// Session token = HMAC-SHA256(LD_PASSWORD, fixed label). Changing LD_PASSWORD logs everyone out.
// Returns null when LD_PASSWORD is not set, so the area stays locked (fails closed).
export async function expectedToken(): Promise<string | null> {
  const secret = process.env.LD_PASSWORD
  if (!secret) return null
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ])
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("ld-session-v1"))
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("")
}

// Constant-time string comparison.
export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

// Only allow redirects back into the L&D area.
export function safeNext(next: string | null | undefined) {
  if (next && /^\/l-and-d(\/[a-z0-9-]*)?$/.test(next) && next !== "/l-and-d/login") return next
  return "/l-and-d"
}
