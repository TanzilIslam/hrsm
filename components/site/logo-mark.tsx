import { cn } from "@/lib/utils"

// HRSM gear mark (modelled on the company ID card logo) in the site colors.
// "dark" is for light backgrounds, "light" for navy ones.
const GEAR =
  "M42.13 15.9 L43.35 5.49 L56.65 5.49 L57.87 15.9 A35 35 0 0 1 68.55 20.32 L76.77 13.83 L86.17 23.23 L79.68 31.45 A35 35 0 0 1 84.1 42.13 L94.51 43.35 L94.51 56.65 L84.1 57.87 A35 35 0 0 1 79.68 68.55 L86.17 76.77 L76.77 86.17 L68.55 79.68 A35 35 0 0 1 57.87 84.1 L56.65 94.51 L43.35 94.51 L42.13 84.1 A35 35 0 0 1 31.45 79.68 L23.23 86.17 L13.83 76.77 L20.32 68.55 A35 35 0 0 1 15.9 57.87 L5.49 56.65 L5.49 43.35 L15.9 42.13 A35 35 0 0 1 20.32 31.45 L13.83 23.23 L23.23 13.83 L31.45 20.32 A35 35 0 0 1 42.13 15.9Z M29 50 a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0Z"
const RING = "M59.96 41.64 A13 13 0 1 0 59.96 58.36"

const tones = {
  dark: { gear: "#142b45", ring: "#f28c28" },
  light: { gear: "#f28c28", ring: "#ffffff" },
} as const

export function LogoMark({
  tone = "dark",
  className,
}: {
  tone?: keyof typeof tones
  className?: string
}) {
  const c = tones[tone]
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("size-10 shrink-0", className)}
    >
      <path d={GEAR} fill={c.gear} fillRule="evenodd" />
      <path
        d={RING}
        fill="none"
        stroke={c.ring}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}
