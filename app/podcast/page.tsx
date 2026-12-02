import type { Metadata } from "next"
import { ContentPage } from "@/components/seo/content-page"
import { TalksContent } from "@/components/desktop/window-contents/talks-content"

const title = "Podcast — Salvador Duarte"
const description =
  "Conversations with thinkers on progress, science, philosophy, economics and the evolving human condition, hosted by Salvador Duarte."
const url = "https://salvadorduarte.com/podcast"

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

export default function PodcastPage() {
  return (
    <ContentPage title="Podcast">
      <TalksContent />
    </ContentPage>
  )
}
