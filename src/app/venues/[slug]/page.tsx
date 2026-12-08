import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaImage } from "@/components/MediaImage";
import { getSpace, spaces } from "@/lib/content";
import { whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return spaces.map((space) => ({ slug: space.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const space = getSpace(slug);
  if (!space) return { title: "Space" };
  return {
    title: space.name,
    description: `${space.name}: ${space.seated} seated, ${space.floating} floating, ${space.sqft} sq ft.`,
  };
}

export default async function SpacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const space = getSpace(slug);
  if (!space) notFound();

  const facts = [
    ["Kind", space.kind],
    ["Area", `${space.sqft} sq ft`],
    ["Dimensions", space.dimensions],
    ["Seated", String(space.seated)],
    ["Floating", String(space.floating)],
    ["Round tables", String(space.round)],
    ["Rain backup", space.rainBackup],
    ["Parking", space.parking],
    ["Next to", space.nextTo],
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/venues" className="text-sm text-[#8c6a3d]">
        Back to spaces
      </Link>
      <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#8c6a3d]">{space.kind} space</p>
      <h1 className="mt-2 font-display text-5xl sm:text-6xl">{space.name}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[#4d463d]">{space.summary}</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <figure className="overflow-hidden rounded-[1.6rem] border border-[#e4d9c8] bg-white">
          <MediaImage src={space.image} alt={space.imageAlt} width={space.width} height={space.height} priority />
          <figcaption className="px-4 py-3 text-sm text-[#6d6458]">Empty, before décor</figcaption>
        </figure>
        {space.dressed ? (
          <figure className="overflow-hidden rounded-[1.6rem] border border-[#e4d9c8] bg-white">
            <MediaImage
              src={space.dressed}
              alt={space.dressedAlt ?? space.name}
              width={space.slug === "baoli-courtyard" ? 1000 : 1400}
              height={space.slug === "baoli-courtyard" ? 1250 : 933}
            />
            <figcaption className="px-4 py-3 text-sm text-[#6d6458]">Dressed for a function — décor is extra</figcaption>
          </figure>
        ) : null}
      </div>
      <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-[#e4d9c8] bg-white px-4 py-3">
            <dt className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">{label}</dt>
            <dd className="mt-1 text-sm">{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-8 grid gap-3">
        {space.notes.map((note) => (
          <li key={note} className="rounded-2xl bg-white px-4 py-3 text-sm leading-6 text-[#3f3830]">
            {note}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm">
        Best for {space.bestFor.join(", ")}.{" "}
        <a className="text-[#8c6a3d]" href={whatsappHref(`Hi, is ${space.name} free for a wedding? Please share seated capacity, starting rent, and a visit time.`)}>
          Ask about this space on WhatsApp
        </a>
        .
      </p>
    </article>
  );
}
