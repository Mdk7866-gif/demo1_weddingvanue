import type { Metadata } from "next";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Facilities",
  description: "Parking, power, washrooms, bridal room, and rain cover at Chandni Lawn.",
};

const facilities = [
  ["Parking", "220 cars in a shaded court on the property, plus valet for the peak hour. Indian venue checks treat one car per four guest families as the floor; 220 covers a 450-seated wedding without spilling onto NH-21."],
  ["Power", "A dedicated generator sized for the hall air-conditioning, not only the lights. Eight hours are included. Diesel after that is billed per hour."],
  ["Air-conditioning", "The indoor backup hall and the foyer are air-conditioned for a full seated count. The lawn is open air. Washrooms and the bridal room are cooled too."],
  ["Washrooms", "Eight ladies’, six gents’, and one accessible washroom — about one fixture per 30 seated guests, tighter than the one-per-100 rule families are told to accept."],
  ["Bridal room and green room", "A day-use bridal room is included even if the family does not stay. Performers get a plain green room with mirrors, water, and a separate entry."],
  ["Rain plan", "A covered walkway from parking to the lawn, and the indoor hall as backup. Seated count drops from 450 on the lawn to 380 indoors. Fire ceremonies stay outdoors only."],
  ["Guest stay", "42 rooms in the haveli beside the lawn for parents and the couple. The rest of a large guest list still needs a Jaipur hotel, about 25 minutes away."],
  ["Water, access, security", "Drinking-water stations on the lawn and in the foyer. Step-free access to the foyer and a lawn path. CCTV on the parking court and gates. A small first-aid room by the foyer."],
  ["Sound and vendors", "House sound in the hall. Outside décor, DJ, and photography may use the east dock from 7:00 am. Catering stays in-house. Outdoor music ends at 10:00 pm; the hall at 11:30 pm."],
  ["Ceremony practicals", "Space for a mandap, a sand pit for the pheras fire, a baraat path that is not the guest parking lane, and front-row seating for elders."],
];

export default function FacilitiesPage() {
  return (
    <>
      <PageIntro
        kicker="Facilities"
        title="What the lawn actually has."
        lede="Families remember parking, washrooms, and whether the generator can run the air-conditioning. These are the facilities of Chandni Lawn — one venue, not a list of halls."
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 lg:grid-cols-2">
        <MediaImage src="/images/venue/parking.webp" alt="Shaded parking court at Chandni Lawn" width={1036} height={690} className="rounded-[1.5rem]" />
        <MediaImage src="/images/venue/walkway.webp" alt="Covered walkway from parking to the lawn" width={1131} height={754} className="rounded-[1.5rem]" />
      </div>
      <ol className="mx-auto mt-8 grid max-w-6xl gap-3 px-4 sm:px-6">
        {facilities.map(([title, text], index) => (
          <li key={title} className="rounded-2xl border border-[#e4d9c8] bg-white p-5">
            <h2 className="font-display text-2xl">
              <span className="mr-2 text-[#8c6a3d]">{index + 1}.</span>
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#4d463d]">{text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
