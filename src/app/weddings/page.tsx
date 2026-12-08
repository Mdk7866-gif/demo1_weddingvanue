import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";
import { functions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Weddings",
  description: "How a multi-day Indian wedding sits across the lawn, courtyard, and hall.",
};

export default function WeddingsPage() {
  return (
    <>
      <PageIntro
        kicker="Plan the wedding"
        title="One campus. A different room for each day."
        lede="Most families here are not booking a ballroom for a single night. Haldi stays in the courtyard, the sangeet takes the hall, and pheras stay on the lawn where a fire is allowed."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6">
        {functions.map((item) => (
          <article key={item.name} className="grid overflow-hidden rounded-[1.6rem] border border-[#e4d9c8] bg-white md:grid-cols-2">
            <MediaImage src={item.image} alt={item.alt} width={item.width} height={item.height} />
            <div className="flex flex-col justify-center p-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">{item.space}</p>
              <h2 className="mt-2 font-display text-4xl">{item.name}</h2>
              <p className="mt-3 text-sm leading-6 text-[#4d463d]">{item.text}</p>
              <Link href={item.href} className="mt-5 text-sm text-[#8c6a3d]">
                See the space
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
