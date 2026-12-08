import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { PageIntro } from "@/components/PageIntro";
import { spaces } from "@/lib/content";

export const metadata: Metadata = {
  title: "Spaces",
  description: "Compare Chandni Lawn, Baoli Courtyard, and Rajat Hall by seated and floating capacity.",
};

export default function VenuesPage() {
  return (
    <>
      <PageIntro
        kicker="Spaces"
        title="Compare the rooms before you compare the décor."
        lede="Each card is a different room, with seated and floating counts kept apart. Open a space for dimensions, rain backup, and the dressed photograph."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 sm:px-6">
        {spaces.map((space) => (
          <article key={space.slug} className="grid overflow-hidden rounded-[1.8rem] border border-[#e4d9c8] bg-white lg:grid-cols-[1.1fr_0.9fr]">
            <MediaImage src={space.image} alt={space.imageAlt} width={space.width} height={space.height} />
            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">{space.kind} · {space.sqft} sq ft</p>
                <h2 className="mt-2 font-display text-4xl">{space.name}</h2>
                <p className="mt-3 text-sm leading-6 text-[#4d463d]">{space.summary}</p>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-[#8c6a3d]">Seated</dt><dd className="text-lg">{space.seated}</dd></div>
                <div><dt className="text-[#8c6a3d]">Floating</dt><dd className="text-lg">{space.floating}</dd></div>
                <div><dt className="text-[#8c6a3d]">Round tables</dt><dd className="text-lg">{space.round}</dd></div>
                <div><dt className="text-[#8c6a3d]">Rain backup</dt><dd>{space.rainBackup}</dd></div>
              </dl>
              <Link href={`/venues/${space.slug}`} className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#1c1915] px-5 text-sm text-[#f6f1e8]">
                Open {space.name}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
