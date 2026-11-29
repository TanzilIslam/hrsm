import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

import { LegalPage } from "@/components/site/legal-page"
import { termsOfUse } from "@/content/legal"

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: "The terms for using the HRSM website.",
  path: "/terms",
})

export default function TermsPage() {
  return <LegalPage doc={termsOfUse} />
}
