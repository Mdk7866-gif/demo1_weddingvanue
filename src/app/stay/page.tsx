import type { Metadata } from "next";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Stay",
  description: "42 rooms at the guest haveli, plus where the rest of a Jaipur guest list sleeps.",
};

const rooms = [
  ["Haveli rooms", "28 rooms", "For parents and the couple’s immediate family"],
  ["Courtyard suites", "8 suites", "Bridal family, with a sitting room"],
  ["Pool-facing rooms", "6 rooms", "Younger guests, still on the estate"],
  ["Bridal room", "Included", "Day use even if you do not stay the night"],
];

export default function StayPage() {
  return (
    <>
      <PageIntro
        kicker="Stay"
        title="Forty-two rooms. The rest of the baraat sleeps in Jaipur."
        lede="The haveli holds the people who need to be on site at dawn. A 400-guest wedding still needs a hotel cluster in the city, about 25 minutes back toward Amer Road."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
        <MediaImage
          src="/images/venue/haveli-rooms.webp"
          alt="Guest haveli with jharokha balconies at golden hour"
          width={1400}
          height={933}
          className="rounded-[1.6rem]"
        />
        <MediaImage
          src="/images/venue/bridal-room.webp"
          alt="Bridal dressing room with a brass mirror and marigold"
          width={1400}
          height={933}
          className="rounded-[1.6rem]"
        />
      </div>
      <dl className="mx-auto mt-8 grid max-w-6xl gap-3 px-4 sm:grid-cols-2 sm:px-6">
        {rooms.map(([name, count, note]) => (
          <div key={name} className="rounded-2xl border border-[#e4d9c8] bg-white p-5">
            <dt className="font-display text-2xl">{name}</dt>
            <dd className="mt-1 text-sm text-[#8c6a3d]">{count}</dd>
            <dd className="mt-2 text-sm leading-6 text-[#4d463d]">{note}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
