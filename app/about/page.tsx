import type { Metadata } from "next"
import { ContentPage } from "@/components/seo/content-page"
import { AboutContent } from "@/components/desktop/window-contents/about-content"

const title = "About — Salvador Duarte"
const description =
  "Salvador Duarte is an 18-year-old Portuguese writer and podcaster working on special projects at Solo Founders, building the home and infrastructure for solo founders."
const url = "https://salvadorduarte.com/about"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export default function AboutPage() {
  return (
    <ContentPage title="About Salvador Duarte">
      <AboutContent />
    </ContentPage>
  )
}
