// Single source for company details. Name, address, phone, email, and website
// come from HRSM's employee ID card. Values marked "placeholder" are still to
// be confirmed with HRSM.
export const site = {
  name: "HRSM",
  fullName: "HRSM Engineering Ltd.",
  website: "https://hrsmengineeringltd.com",
  tagline: "Building The Future With Excellence",
  description:
    "HRSM is a construction and engineering company in Bangladesh delivering residential, commercial, industrial, and infrastructure projects.",
  contact: {
    street: "House 85, Road 07, Sector 04, Uttara",
    city: "Dhaka",
    postalCode: "1230",
    address: "House 85, Road 07, Sector 04, Uttara, Dhaka 1230, Bangladesh",
    phone: "+880 1347-136653",
    email: "hrsmengineeringltd@gmail.com",
    // placeholder: office hours were not on the ID card
    hours: "Sat – Thu, 9:00 AM – 6:00 PM",
    // WhatsApp number in international format, digits only. Same number as the
    // mobile on the ID card; confirm it is on WhatsApp.
    whatsapp: "8801347136653",
    // Text for the Google Maps embed on the contact page
    mapQuery: "House 85, Road 7, Sector 4, Uttara, Dhaka 1230, Bangladesh",
  },
  // Homepage hero. The poster is a photo (DEMO: Unsplash). Add a short, compressed
  // MP4 as `video` (for example in public/videos) and it fades in over the
  // photo; leave it empty for a photo-only hero.
  hero: {
    video: "",
    poster:
      "https://e2ghm7xyzayxjb1o.public.blob.vercel-storage.com/media/demo/hero-1.jpg",
  },
  social: {
    // placeholder: replace with real URLs
    facebook: "https://facebook.com",
    linkedin: "",
  },
} as const

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Our Team", href: "/team" },
  { label: "Contact Us", href: "/contact" },
] as const

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Clients & Partners", href: "/clients" },
    { label: "News & Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const
