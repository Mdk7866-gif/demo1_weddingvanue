export type GalleryTag = "Exterior" | "Interior" | "Functions" | "Dining" | "Stay";

export type GalleryImage = {
  src: string;
  alt: string;
  tag: GalleryTag;
  width: number;
  height: number;
};

const landscape = { width: 1400, height: 933 };
const wide = { width: 1600, height: 1000 };
const portrait = { width: 1000, height: 1250 };

export const gallery: GalleryImage[] = [
  { src: "/images/venue/lawn-dusk.webp", alt: "Chandni Lawn at dusk with a low mandap and brass lanterns", tag: "Exterior", ...wide },
  { src: "/images/venue/lawn-empty.webp", alt: "Chandni Lawn in the afternoon with no décor", tag: "Exterior", ...landscape },
  { src: "/images/venue/facade.webp", alt: "Sandstone building beside the lawn", tag: "Exterior", ...landscape },
  { src: "/images/venue/gate.webp", alt: "Quiet entrance to the estate", tag: "Exterior", ...landscape },
  { src: "/images/venue/driveway.webp", alt: "Tree-lined driveway to the lawn", tag: "Exterior", ...landscape },
  { src: "/images/venue/garden.webp", alt: "Garden path beside the lawn", tag: "Exterior", ...landscape },
  { src: "/images/venue/parking.webp", alt: "In-house shaded parking court", tag: "Exterior", ...landscape },
  { src: "/images/venue/night-lights.webp", alt: "Lawn at night with lanterns only", tag: "Exterior", ...landscape },
  { src: "/images/venue/walkway.webp", alt: "Covered walkway from parking to the lawn", tag: "Exterior", ...landscape },
  { src: "/images/venue/trees.webp", alt: "Neem trees along the edge of the lawn", tag: "Exterior", ...landscape },
  { src: "/images/venue/hall-empty.webp", alt: "Empty indoor hall used as rain backup", tag: "Interior", ...landscape },
  { src: "/images/venue/foyer.webp", alt: "Marble foyer inside the lawn building", tag: "Interior", ...landscape },
  { src: "/images/venue/bridal-room.webp", alt: "Bridal room with a brass mirror", tag: "Interior", ...landscape },
  { src: "/images/venue/lounge.webp", alt: "Family lounge with a sandstone window", tag: "Interior", ...landscape },
  { src: "/images/venue/corridor.webp", alt: "Arched corridor inside the building", tag: "Interior", ...landscape },
  { src: "/images/venue/arches.webp", alt: "Cream arches and a brass lantern", tag: "Interior", ...landscape },
  { src: "/images/venue/green-room.webp", alt: "Plain green room for performers", tag: "Interior", ...landscape },
  { src: "/images/venue/chandelier.webp", alt: "Chandelier in the empty hall", tag: "Interior", ...landscape },
  { src: "/images/venue/haldi.webp", alt: "Haldi on floor mats beside the lawn", tag: "Functions", ...portrait },
  { src: "/images/venue/mehendi.webp", alt: "Mehendi under a cream shamiana", tag: "Functions", ...landscape },
  { src: "/images/venue/baraat.webp", alt: "Baraat arriving on the driveway", tag: "Functions", ...landscape },
  { src: "/images/venue/pheras.webp", alt: "Pheras at dusk on the lawn", tag: "Functions", ...portrait },
  { src: "/images/venue/sangeet.webp", alt: "Sangeet in the indoor hall", tag: "Functions", ...landscape },
  { src: "/images/venue/reception.webp", alt: "Night reception on the lawn", tag: "Functions", ...landscape },
  { src: "/images/venue/mandap.webp", alt: "Floral mandap before guests arrive", tag: "Functions", ...landscape },
  { src: "/images/venue/varmala.webp", alt: "Varmala on the lawn", tag: "Functions", ...landscape },
  { src: "/images/venue/family-seating.webp", alt: "Elders seated at the ceremony", tag: "Functions", ...landscape },
  { src: "/images/venue/dhol.webp", alt: "Dhol players on the driveway", tag: "Functions", ...landscape },
  { src: "/images/venue/stage.webp", alt: "Low stage before the sangeet", tag: "Functions", ...landscape },
  { src: "/images/venue/entry.webp", alt: "Bride entering the lawn with family", tag: "Functions", ...landscape },
  { src: "/images/venue/buffet.webp", alt: "Wedding buffet with brass dishes", tag: "Dining", ...landscape },
  { src: "/images/venue/dinner-tables.webp", alt: "Dinner tables set on the lawn", tag: "Dining", ...landscape },
  { src: "/images/venue/live-counter.webp", alt: "Live counter at dinner", tag: "Dining", ...landscape },
  { src: "/images/venue/dessert.webp", alt: "Indian dessert table", tag: "Dining", ...landscape },
  { src: "/images/venue/breakfast.webp", alt: "Morning breakfast for staying family", tag: "Dining", ...landscape },
  { src: "/images/venue/thali.webp", alt: "Rajasthani wedding thali", tag: "Dining", ...landscape },
  { src: "/images/venue/chai.webp", alt: "Tea station under the trees", tag: "Dining", ...landscape },
  { src: "/images/venue/haveli.webp", alt: "Guest haveli at golden hour", tag: "Stay", ...landscape },
  { src: "/images/venue/guest-room.webp", alt: "Guest room with ivory linen", tag: "Stay", ...landscape },
  { src: "/images/venue/suite.webp", alt: "Family suite with a sitting corner", tag: "Stay", ...landscape },
  { src: "/images/venue/balcony.webp", alt: "Balcony looking toward the lawn", tag: "Stay", ...landscape },
  { src: "/images/venue/courtyard-stay.webp", alt: "Courtyard rooms for staying family", tag: "Stay", ...landscape },
  { src: "/images/venue/sitting-room.webp", alt: "Sitting room in the haveli", tag: "Stay", ...landscape },
  { src: "/images/venue/linen.webp", alt: "Ivory linen and a marigold garland", tag: "Stay", ...landscape },
];

export const filters = ["All", "Exterior", "Interior", "Functions", "Dining", "Stay"] as const;
