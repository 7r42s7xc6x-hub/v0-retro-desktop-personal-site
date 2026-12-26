import type { Metadata } from "next"
import { ContentPage } from "@/components/seo/content-page"
import { TravelsContent } from "@/components/desktop/window-contents/travels-content"

const title = "Travels — Salvador Duarte"
const description = "The countries and US states Salvador Duarte has visited or lived in, mapped out."
const url = "https://salvadorduarte.com/travels"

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

export default function TravelsPage() {
  return (
    <ContentPage title="Travels">
      <TravelsContent />
    </ContentPage>
  )
}
