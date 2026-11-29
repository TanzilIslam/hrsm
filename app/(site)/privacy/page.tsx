import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

import { LegalPage } from "@/components/site/legal-page"
import { privacyPolicy } from "@/content/legal"

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How HRSM collects, uses, and protects your information.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} />
}
