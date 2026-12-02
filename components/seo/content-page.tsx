import Link from "next/link"
import type { ReactNode } from "react"

export function ContentPage({
  title,
  tagline,
  children,
}: {
  title: string
  tagline?: string
  children: ReactNode
}) {
  return (
    <main className="min-h-screen bg-[#f5f5f0] text-[#1a1a1a]">
      <div className="mx-auto max-w-2xl px-6 py-12 font-mono">
        <Link href="/" className="text-xs text-blue-700 underline hover:text-blue-900">
          ← Back to desktop
        </Link>
        <h1 className="mt-4 text-2xl font-bold tracking-wide">{title}</h1>
        {tagline && <p className="mt-1 text-sm text-gray-600">{tagline}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </main>
  )
}
