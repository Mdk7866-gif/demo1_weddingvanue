export const site = {
  name: "Chandni Lawn",
  place: "Chandwaji, Jaipur",
  tagline: "One lawn. The whole wedding.",
  phoneDisplay: "8511274216",
  phoneTel: "+918511274216",
  whatsappNumber: "918511274216",
  whatsappMessage:
    "Hi, I’m planning a wedding at Chandni Lawn, Chandwaji. Please share availability, the starting tariff, and a time to visit.",
  addressLines: ["Chandni Lawn", "NH-21, Chandwaji", "Jaipur, Rajasthan 303104"],
  hours: "Site visits daily, 10:00–18:00",
  email: "visits@chandnilawn.demo",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Chandwaji+Jaipur+Rajasthan",
  mapLabel: "Chandwaji, Jaipur — demo map pin",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
  },
  demoNote:
    "Fictional demo venue. Address, history, tariffs, and social links are placeholders — not a real booking office.",
} as const;

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/gallery", label: "Gallery" },
  { href: "/facilities", label: "Facilities" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
] as const;
