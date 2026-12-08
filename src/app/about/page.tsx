import type { Metadata } from "next";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "The history of Chandni Lawn and its founder, Harishankar Shekhawat.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About"
        title="A farmland lawn, kept as one place."
        lede="Chandni Lawn is a fictional demo. The history below is written so the page has a founder, a year, and a reason the family never split the ground into several venues."
      />
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <figure className="overflow-hidden rounded-[1.6rem] border border-[#e4d9c8] bg-white">
          <MediaImage
            src="/images/venue/founder.webp"
            alt="Harishankar Shekhawat on the veranda at Chandni Lawn"
            width={1000}
            height={1250}
            priority
          />
          <figcaption className="px-4 py-3 text-sm text-[#6d6458]">
            Harishankar Shekhawat, founder. Demo portrait.
          </figcaption>
        </figure>
        <div className="space-y-4 text-sm leading-7 text-[#3f3830] sm:text-base">
          <p>
            In this story, Harishankar Shekhawat farmed the Chandwaji plot until 1998. Weddings in the family had been happening on the same grass for years, with cars in the mustard field and dinner under a shamiana that leaked. He stopped leasing the field for a season and kept it as a lawn.
          </p>
          <p>
            He refused a second banquet brand on the same land. One driveway, one parking court, one kitchen. The indoor hall came in 2009 only as rain cover, not as another venue to sell on the same Saturday.
          </p>
          <p>
            He still walks the lawn before a pheras, mostly to check the sand pit and whether the generator was tested that afternoon. His son runs the kitchen. The office number on this demo is a placeholder.
          </p>
          <p>
            Jaipur airport is about 18 km. The lawn seats 450 with a mandap and a buffet, or floats 900 if dinner is not fully seated. Those are the only numbers the family publishes, because there is only one lawn.
          </p>
        </div>
      </div>
    </>
  );
}
