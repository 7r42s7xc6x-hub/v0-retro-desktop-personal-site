import type { Metadata } from "next"
import { ContentPage } from "@/components/seo/content-page"

const title = "Writing — Salvador Duarte"
const description =
  "Essays by Salvador Duarte on philosophy, economics, progress and technology, published on Substack."
const url = "https://salvadorduarte.com/writing"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export default function WritingPage() {
  return (
    <ContentPage title="Writing" tagline="Essays on philosophy, economics, progress and technology.">
      <div className="space-y-4 font-mono text-sm">
        <p className="leading-relaxed text-black">
          I write about philosophy, economics, progress and technology — the same threads I explore on the{" "}
          <a href="/podcast" className="underline hover:text-blue-700">
            podcast
          </a>
          . All of my essays are published on Substack.
        </p>
        <a
          href="https://salvadorcduarte.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border-2 border-[#403b32] bg-[#fffaf0] px-3 py-2 text-xs text-blue-700 underline shadow-[2px_2px_0_#403b32] hover:bg-white"
        >
          Read on salvadorcduarte.substack.com
        </a>
      </div>
    </ContentPage>
  )
}
