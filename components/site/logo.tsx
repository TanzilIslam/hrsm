import Link from "next/link"

import { LogoMark } from "@/components/site/logo-mark"
import { cn } from "@/lib/utils"

// Gear mark (from HRSM's ID card logo, in the site colors) with the wordmark.
// `light` is for navy backgrounds. In the collapsed admin sidebar only the
// mark stays visible (the text lives in the last child span).
export function Logo({
  className,
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)}>
      <LogoMark tone={light ? "light" : "dark"} className="size-10" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-wide",
            light ? "text-white" : "text-navy"
          )}
        >
          HRSM
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase",
            light ? "text-white/70" : "text-muted-foreground"
          )}
        >
          Engineering Ltd.
        </span>
      </span>
    </Link>
  )
}
