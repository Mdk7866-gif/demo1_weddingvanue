import type { Metadata } from "next";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "About the fictional Aamari Kothi wedding estate demo.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About"
        title="A demo estate, written like a real one."
        lede="Aamari Kothi is not a working venue. The story below is sample copy so the website can show how a Jaipur estate should introduce itself: years, rooms, and who is on site — without invented awards."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <MediaImage
          src="/images/venue/estate-day.webp"
          alt="Daytime approach to the estate through neem trees"
          width={1600}
          height={1000}
          className="rounded-[1.6rem]"
        />
        <div className="space-y-4 text-sm leading-7 text-[#3f3830]">
          <p>
            In this demo, the estate opened for weddings in 2014 on family land at Chandwaji. The banquet manager stays through the reception. There is no “best venue in Jaipur” claim, because that is not how families choose.
          </p>
          <p>
            What the site is for: a 10-second filter on a phone, then a WhatsApp thread, then a visit. Online checkout would be the wrong ending.
          </p>
          <p>Parking for 220 cars is in-house. Jaipur airport is about 18 km. Amer is the other direction, about 25 minutes in wedding traffic.</p>
        </div>
      </div>
    </>
  );
}
