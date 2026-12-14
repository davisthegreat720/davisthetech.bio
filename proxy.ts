import { NextResponse, type NextRequest } from "next/server"
import { LD_COOKIE, expectedToken, safeEqual } from "@/lib/l-and-d"

// Next.js 16 "proxy" (formerly middleware). Guards everything under /l-and-d except the login page.
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === "/l-and-d/login") return NextResponse.next()

  const token = await expectedToken()
  const cookie = req.cookies.get(LD_COOKIE)?.value

  if (token && cookie && safeEqual(cookie, token)) {
    const res = NextResponse.next()
    res.headers.set("X-Robots-Tag", "noindex, nofollow")
    return res
  }

  const url = req.nextUrl.clone()
  url.pathname = "/l-and-d/login"
  url.search = ""
  url.searchParams.set("next", pathname)
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ["/l-and-d", "/l-and-d/:path*"],
}
