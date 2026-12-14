import { NextResponse, type NextRequest } from "next/server"
import { LD_COOKIE } from "@/lib/l-and-d"

export async function POST(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/", req.url), 303)
  res.cookies.set(LD_COOKIE, "", { path: "/", maxAge: 0 })
  return res
}
