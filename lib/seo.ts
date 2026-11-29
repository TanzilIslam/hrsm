import type { Metadata } from "next"

import { site } from "@/lib/site"

type PageMetaInput = {
  /** Page title without the site name (the layout template adds "| HRSM"). */
  title: string
  description: string
  /** Path on this site, e.g. "/about". Used for the canonical and og:url. */
  path: string
  /** Absolute image URL. Falls back to the generated brand card. */
  image?: string | null
  type?: "website" | "article"
  publishedTime?: string
  /** Use the title exactly as given (the homepage). */
  absoluteTitle?: boolean
}

// One call gives a public page its title, description, canonical URL, Open
// Graph tags, and Twitter card. Page-level openGraph replaces the root one
// entirely, so every public page builds the full set through this helper.
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`
  const images = [image || "/opengraph-image"]

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.fullName,
      locale: "en_BD",
      title: fullTitle,
      description,
      url: path,
      images,
      ...(type === "article"
        ? { type: "article" as const, publishedTime }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  }
}
