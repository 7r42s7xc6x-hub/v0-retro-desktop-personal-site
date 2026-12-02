import type { Metadata } from "next"
import { ContentPage } from "@/components/seo/content-page"
import { ProjectsContent } from "@/components/desktop/window-contents/projects-content"

const title = "Projects — Salvador Duarte"
const description =
  "Projects built by Salvador Duarte, including Lusotech, the Tyler Cowen Simulator, Solo Database, Claim Checker and the Dossier of World's Churches."
const url = "https://salvadorduarte.com/projects"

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

export default function ProjectsPage() {
  return (
    <ContentPage title="Projects">
      <ProjectsContent />
    </ContentPage>
  )
}
