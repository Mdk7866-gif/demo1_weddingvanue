import type { Metadata } from "next";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Catering and bar",
  description: "In-house kitchen, veg line, and alcohol permit rules at Aamari Kothi.",
};

const rules = [
  ["Kitchen", "In-house only. Outside caterers are not allowed, including for a Jain thali — we cook that menu."],
  ["Veg line", "A separate veg counter and utensils. Tell us about onion-garlic restrictions when you enquire."],
  ["Cuisines", "Rajasthani, North Indian, and a short continental breakfast for staying guests. No live counters in the starting plate."],
  ["Alcohol", "Allowed with a permit the estate files. Corkage if you bring bottles. Ahmedabad-style dry events can be hosted; just say so."],
  ["Service end", "Dinner service closes 30 minutes before music cutoff, so the lawn is not still plating at 10:00 pm."],
];

export default function CateringPage() {
  return (
    <>
      <PageIntro
        kicker="Catering & bar"
        title="The kitchen stays ours. The decorator can be yours."
        lede="Jaipur farmhouses often hide this until the contract. Here it is the first line: catering is in-house. Décor, DJ, and florist can be yours, with a vendor fee."
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MediaImage
          src="/images/venue/buffet.webp"
          alt="Night buffet with brass serving dishes under a pavilion"
          width={1400}
          height={933}
          className="rounded-[1.6rem]"
        />
        <ul className="mt-6 grid gap-3">
          {rules.map(([title, text]) => (
            <li key={title} className="rounded-2xl border border-[#e4d9c8] bg-white p-5">
              <h2 className="font-display text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#4d463d]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
