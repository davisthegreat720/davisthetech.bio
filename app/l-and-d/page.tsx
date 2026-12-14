import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { guides } from "@/lib/l-and-d"

export const metadata: Metadata = {
  title: "L&D | Danielle Davis",
  description: "Private learning and development study guides.",
  robots: { index: false, follow: false },
}

export const dynamic = "force-dynamic"

export default function LearningPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">L&amp;D</h1>
            <p className="max-w-2xl text-[17px] text-muted-foreground">
              Study guides for interviews and certifications.
            </p>
          </div>
          <form action="/api/l-and-d/logout" method="post">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-md border-2 border-foreground bg-card px-4 text-sm font-bold shadow-nb-sm transition-all hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Sign out
            </button>
          </form>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <a
                href={`/l-and-d/${g.slug}`}
                className="flex h-full flex-col gap-3 rounded-md border-2 border-foreground bg-card p-5 shadow-nb transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-6"
              >
                <h2 className="text-xl font-extrabold leading-snug">{g.title}</h2>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{g.description}</p>
                <p className="mt-auto w-fit rounded-md border-2 border-foreground bg-primary px-2 py-0.5 font-mono text-xs font-bold">
                  Updated {g.updated}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
