export const site = {
  name: "Aamari Kothi",
  place: "Chandwaji, Jaipur",
  tagline: "A wedding estate that stays quiet until your wedding arrives.",
  phoneDisplay: "8511274216",
  phoneTel: "+918511274216",
  whatsappNumber: "918511274216",
  whatsappMessage:
    "Hi, I’m planning a wedding at Aamari Kothi. Please share availability, starting per-plate and lawn rent, and a time for a site visit.",
  addressLines: ["Aamari Kothi", "NH-21, Chandwaji", "Jaipur, Rajasthan 303104"],
  hours: "Site visits daily, 10:00–18:00",
  email: "visits@aamarikothi.demo",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Chandwaji+Jaipur+Rajasthan",
  mapLabel: "Chandwaji, Jaipur — demo map pin",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
  },
  demoNote:
    "Fictional demo venue. Address, tariffs, reviews, and social links are placeholders for this demo — not a real booking office.",
} as const;

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/venues", label: "Venues" },
  { href: "/gallery", label: "Gallery" },
  { href: "/weddings", label: "Weddings" },
  { href: "/stay", label: "Stay" },
  { href: "/pricing", label: "Pricing" },
  { href: "/visit", label: "Visit" },
] as const;

export const footerNav = [
  ...nav,
  { href: "/catering", label: "Catering & bar" },
  { href: "/faqs", label: "FAQs" },
  { href: "/policies", label: "Policies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
