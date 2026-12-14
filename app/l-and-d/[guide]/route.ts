import { readFile } from "node:fs/promises"
import path from "node:path"
import { getGuide } from "@/lib/l-and-d"

// Serves a standalone study-guide HTML file. Access is enforced by proxy.ts.
export async function GET(_req: Request, { params }: { params: Promise<{ guide: string }> }) {
  const { guide } = await params
  const g = getGuide(guide)
  if (!g) return new Response("Not found", { status: 404 })

  const html = await readFile(path.join(process.cwd(), "content", "l-and-d", g.file), "utf8")
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  })
}
