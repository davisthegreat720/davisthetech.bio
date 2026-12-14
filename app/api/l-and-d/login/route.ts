import { NextResponse, type NextRequest } from "next/server"
import { LD_COOKIE, LD_MAX_AGE, expectedToken, safeEqual, safeNext } from "@/lib/l-and-d"

export async function POST(req: NextRequest) {
  const form = await req.formData()
  const password = String(form.get("password") ?? "")
  const next = safeNext(String(form.get("next") ?? ""))
  const login = new URL("/l-and-d/login", req.url)
  login.searchParams.set("next", next)

  const token = await expectedToken()
  if (!token) {
    login.searchParams.set("error", "config")
    return NextResponse.redirect(login, 303)
  }

  const secret = process.env.LD_PASSWORD ?? ""
  if (!safeEqual(password, secret)) {
    login.searchParams.set("error", "1")
    return NextResponse.redirect(login, 303)
  }

  const res = NextResponse.redirect(new URL(next, req.url), 303)
  res.cookies.set(LD_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: LD_MAX_AGE,
  })
  return res
}
