export type Space = {
  slug: string;
  name: string;
  kind: "Outdoor" | "Indoor";
  sqft: string;
  dimensions: string;
  seated: number;
  floating: number;
  round: number;
  bestFor: string[];
  rainBackup: string;
  parking: string;
  nextTo: string;
  image: string;
  imageAlt: string;
  dressed?: string;
  dressedAlt?: string;
  width: number;
  height: number;
  summary: string;
  notes: string[];
};

export const spaces: Space[] = [
  {
    slug: "chandni-lawn",
    name: "Chandni Lawn",
    kind: "Outdoor",
    sqft: "18,400",
    dimensions: "160 × 115 ft",
    seated: 450,
    floating: 900,
    round: 400,
    bestFor: ["Pheras", "Reception", "Baraat gathering"],
    rainBackup: "Rajat Hall — 380 seated",
    parking: "220 cars, in-house court",
    nextTo: "Baraat driveway, bridal room, dining pavilion",
    image: "/images/venue/chandni-empty.webp",
    imageAlt: "Empty Chandni Lawn in late afternoon, sandstone haveli behind the open grass",
    dressed: "/images/venue/reception-night.webp",
    dressedAlt: "Night reception on Chandni Lawn with ivory tables and a softly lit mandap",
    width: 1400,
    height: 933,
    summary:
      "The main lawn. Families use it for pheras at dusk and a reception that can float. Décor is not included, so the empty photograph is the one to trust.",
    notes: [
      "Seated count assumes a mandap, a 24-foot stage, and a buffet line. Floating is for a reception with lounge pockets, not a seated dinner.",
      "Outdoor music ends at 10:00 pm. The reception can move into Rajat Hall without changing guest count if the weather turns.",
      "Havan and pheras fire are allowed on this lawn only, with a sand pit the estate provides.",
    ],
  },
  {
    slug: "baoli-courtyard",
    name: "Baoli Courtyard",
    kind: "Outdoor",
    sqft: "6,200",
    dimensions: "92 × 68 ft",
    seated: 160,
    floating: 280,
    round: 140,
    bestFor: ["Haldi", "Mehendi", "Intimate pheras"],
    rainBackup: "Rajat Hall side bay — 120 seated",
    parking: "Shared 220-car court, 40 m walk",
    nextTo: "Guest haveli, bridal room",
    image: "/images/venue/baoli-empty.webp",
    imageAlt: "Empty Baoli Courtyard with a shallow square basin and cream arches",
    dressed: "/images/venue/baoli-haldi.webp",
    dressedAlt: "Haldi in the Baoli Courtyard with floor seating and marigold",
    width: 1400,
    height: 933,
    summary:
      "A stepped courtyard for daytime functions. Floor seating fits a haldi or mehendi without pretending it can hold the reception.",
    notes: [
      "Best as floor seating. Theatre rows feel cramped once the basin and a small stage are in.",
      "No amplified music after 9:00 pm in the courtyard. Dhol for a short baraat welcome is fine before that.",
      "The rain plan is a smaller bay of Rajat Hall, not the full hall. Ask us to show both on the visit.",
    ],
  },
  {
    slug: "rajat-hall",
    name: "Rajat Hall",
    kind: "Indoor",
    sqft: "8,400",
    dimensions: "120 × 70 × 22 ft",
    seated: 380,
    floating: 700,
    round: 320,
    bestFor: ["Sangeet", "Reception backup", "Winter pheras"],
    rainBackup: "This is the backup",
    parking: "Covered drop-off plus the 220-car court",
    nextTo: "Bridal room, service kitchen, load-in dock",
    image: "/images/venue/rajat-empty.webp",
    imageAlt: "Empty pillarless Rajat Hall with cream walls and daylight from the side",
    dressed: "/images/venue/sangeet.webp",
    dressedAlt: "Rajat Hall dressed for a sangeet, with a low stage and seated guests",
    width: 1400,
    height: 933,
    summary:
      "A pillarless air-conditioned hall. It is the sangeet room and the named rain backup for Chandni Lawn, at a slightly lower seated count.",
    notes: [
      "Load-in is a separate dock on the east side, not through the guest driveway. Trucks can enter from 7:00 am.",
      "Indoor music until 11:30 pm. Generator covers 8 hours; diesel after that is billed per hour.",
      "Furniture for a basic theatre or round layout is included. Mandap, stage skin, and floral are the decorator’s.",
    ],
  },
];

export function getSpace(slug: string) {
  return spaces.find((space) => space.slug === slug);
}

export const policies = [
  { label: "Catering", value: "In-house only" },
  { label: "Kitchen", value: "Veg and non-veg, separate veg line" },
  { label: "Alcohol", value: "Permit required — estate files it" },
  { label: "Décor", value: "Outside decorator allowed" },
  { label: "Havan", value: "Outdoor lawn only" },
  { label: "Music", value: "Lawn 10:00 pm · Hall 11:30 pm" },
];

export const functions = [
  {
    name: "Haldi",
    space: "Baoli Courtyard",
    href: "/venues/baoli-courtyard",
    image: "/images/venue/baoli-haldi.webp",
    width: 1000,
    height: 1250,
    alt: "Haldi ceremony with floor seating in a sandstone courtyard",
    text: "Morning light, floor mats, and a basin that keeps the turmeric off the reception lawn.",
  },
  {
    name: "Mehendi",
    space: "Baoli Courtyard",
    href: "/venues/baoli-courtyard",
    image: "/images/venue/mehendi.webp",
    width: 1400,
    height: 933,
    alt: "Mehendi seating under a cream shamiana with a bride and family",
    text: "Low bolsters and a shamiana. Plan 160 seated, not a floating cocktail count.",
  },
  {
    name: "Baraat",
    space: "Chandni driveway",
    href: "/venues/chandni-lawn",
    image: "/images/venue/baraat.webp",
    width: 1400,
    height: 933,
    alt: "Baraat arriving along a tree-lined sandstone driveway",
    text: "The horse and dhol stay on the driveway. Guest cars use the shaded court, not this path.",
  },
  {
    name: "Pheras",
    space: "Chandni Lawn",
    href: "/venues/chandni-lawn",
    image: "/images/venue/pheras.webp",
    width: 1000,
    height: 1250,
    alt: "Outdoor pheras at dusk with a sacred fire and family seated close",
    text: "Fire is allowed on the lawn. If it rains, pheras move indoors and the fire does not.",
  },
  {
    name: "Sangeet",
    space: "Rajat Hall",
    href: "/venues/rajat-hall",
    image: "/images/venue/sangeet.webp",
    width: 1400,
    height: 933,
    alt: "Sangeet inside the pillarless hall at night",
    text: "Seating plus a low stage. Indoor music can run to 11:30 pm, which the lawn cannot.",
  },
  {
    name: "Reception",
    space: "Chandni Lawn",
    href: "/venues/chandni-lawn",
    image: "/images/venue/reception-night.webp",
    width: 1400,
    height: 933,
    alt: "Night reception on the lawn with round tables and candles",
    text: "Round tables for 400, or a floating reception up to 900 if dinner is not fully seated.",
  },
];

export const gallery = [
  { src: "/images/venue/hero-lawn.webp", alt: "Dusk view of Chandni Lawn with a low mandap and brass lanterns", tag: "Lawn", width: 1600, height: 1000 },
  { src: "/images/venue/chandni-empty.webp", alt: "Chandni Lawn without décor", tag: "Empty space", width: 1400, height: 933 },
  { src: "/images/venue/baoli-empty.webp", alt: "Empty Baoli Courtyard", tag: "Empty space", width: 1400, height: 933 },
  { src: "/images/venue/rajat-empty.webp", alt: "Empty Rajat Hall", tag: "Empty space", width: 1400, height: 933 },
  { src: "/images/venue/baoli-haldi.webp", alt: "Haldi in the courtyard", tag: "Functions", width: 1000, height: 1250 },
  { src: "/images/venue/mehendi.webp", alt: "Mehendi under a shamiana", tag: "Functions", width: 1400, height: 933 },
  { src: "/images/venue/pheras.webp", alt: "Pheras at dusk", tag: "Functions", width: 1000, height: 1250 },
  { src: "/images/venue/sangeet.webp", alt: "Sangeet in Rajat Hall", tag: "Functions", width: 1400, height: 933 },
  { src: "/images/venue/baraat.webp", alt: "Baraat on the driveway", tag: "Functions", width: 1400, height: 933 },
  { src: "/images/venue/reception-night.webp", alt: "Night reception", tag: "Functions", width: 1400, height: 933 },
  { src: "/images/venue/buffet.webp", alt: "Buffet under the dining pavilion", tag: "Food", width: 1400, height: 933 },
  { src: "/images/venue/bridal-room.webp", alt: "Bridal dressing room", tag: "Stay", width: 1400, height: 933 },
  { src: "/images/venue/haveli-rooms.webp", alt: "Guest haveli at golden hour", tag: "Stay", width: 1400, height: 933 },
  { src: "/images/venue/estate-day.webp", alt: "Daytime approach to the estate", tag: "Estate", width: 1600, height: 1000 },
  { src: "/images/venue/parking.webp", alt: "Tree-shaded in-house parking court", tag: "Estate", width: 1400, height: 933 },
  { src: "/images/venue/detail-brass.webp", alt: "Brass lanterns and jasmine against sandstone", tag: "Estate", width: 1400, height: 933 },
];

export const faqs = [
  {
    q: "What is seated versus floating?",
    a: "Seated includes a stage, mandap, and buffet. Floating is standing room with lounge pockets. Chandni Lawn is 450 seated or 900 floating — not both at once.",
  },
  {
    q: "Are other events on the same day?",
    a: "One wedding party has the estate exclusively from 10:00 am until music cutoff. We do not split the lawn with another family.",
  },
  {
    q: "Can we do a havan or fireworks?",
    a: "Havan and the pheras fire are allowed on Chandni Lawn, in a sand pit we provide. Fireworks are not allowed. Indoor fire is not allowed.",
  },
  {
    q: "What is in the starting tariff?",
    a: "Venue, basic house lighting, bridal room, in-house parking, and 8 hours of generator. Décor, alcohol, DJ, floral mandap, extra hours, and GST are not included.",
  },
  {
    q: "Do weekday and peak dates cost the same?",
    a: "No. October to March, long weekends, and muhurat dates sit at the top of the band. A Tuesday in July sits at the bottom. We confirm the band on WhatsApp before the visit.",
  },
  {
    q: "Is there a bridal room if we are not staying?",
    a: "Yes. The bridal room is included with the venue, even for a single-day wedding. Overnight rooms are separate.",
  },
  {
    q: "Can we bring our own bar?",
    a: "Alcohol is allowed with a permit, which the estate files. Corkage applies if you bring bottles. In-house bar brands are listed on the visit.",
  },
  {
    q: "When does music stop?",
    a: "Outdoor lawn and courtyard: 10:00 pm, courtyard amplified music 9:00 pm. Rajat Hall: 11:30 pm. Dhol on the driveway is welcome during the baraat window.",
  },
  {
    q: "How do we hold a date?",
    a: "50% of the lawn or hall rent holds the date. It is adjustable against the final bill if the wedding happens. Date changes depend on the new date still being open. See Policies.",
  },
  {
    q: "Can our decorator and DJ come in?",
    a: "Yes, with a vendor entry fee and the east-dock load-in window from 7:00 am. Catering stays in-house. We do not allow a second kitchen.",
  },
  {
    q: "Who gets the liquor licence?",
    a: "The estate applies. You pay the government fee and share the bar plan three weeks before the date.",
  },
  {
    q: "What if it rains?",
    a: "Chandni Lawn moves to Rajat Hall. Seated capacity drops from 450 to 380. The courtyard’s backup is a 120-seat bay, not the full hall if the hall is already the sangeet.",
  },
];

export const tariffs = [
  { label: "Veg per plate", value: "₹1,450 – ₹2,200" },
  { label: "Non-veg per plate", value: "₹1,750 – ₹2,650" },
  { label: "Chandni Lawn rent", value: "₹2.4 lakh / slot" },
  { label: "Rajat Hall rent", value: "₹1.6 lakh / slot" },
  { label: "Baoli Courtyard", value: "₹80,000 / daytime slot" },
  { label: "Minimum guarantee", value: "200 guests" },
];
