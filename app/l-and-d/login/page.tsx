import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { safeNext } from "@/lib/l-and-d"

export const metadata: Metadata = {
  title: "L&D sign in | Danielle Davis",
  robots: { index: false, follow: false },
}

const errors: Record<string, string> = {
  "1": "That password is incorrect. Try again.",
  config: "Sign-in is not set up yet. Add LD_PASSWORD in the Vercel project settings and redeploy.",
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>
}) {
  const { next, error } = await searchParams
  const message = error ? errors[error] : undefined

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-black tracking-tight">L&amp;D</h1>
        <form
          action="/api/l-and-d/login"
          method="post"
          className="flex flex-col gap-4 rounded-md border-2 border-foreground bg-card p-6 shadow-nb"
        >
          <input type="hidden" name="next" value={safeNext(next)} />
          <label htmlFor="ld-password" className="text-sm font-bold">
            Password
          </label>
          <input
            id="ld-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            autoFocus
            aria-describedby={message ? "ld-error" : undefined}
            className="h-12 w-full rounded-md border-2 border-foreground bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          {message && (
            <p id="ld-error" role="alert" className="rounded-md border-2 border-foreground bg-destructive px-3 py-2 text-sm font-bold text-destructive-foreground">
              {message}
            </p>
          )}
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-foreground bg-primary px-4 font-black shadow-nb-sm transition-all hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Sign in
          </button>
        </form>
      </main>
    </div>
  )
}
