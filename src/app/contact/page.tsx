import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp, or map pin for the Aamari Kothi demo.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Call, WhatsApp, or come and see the empty lawn."
        lede="The number on this demo is the project default. Social profiles are placeholders until a real venue replaces them."
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6">
        <a href={`tel:${site.phoneTel}`} className="rounded-[1.6rem] border border-[#e4d9c8] bg-white p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">Call</p>
          <p className="mt-2 font-display text-4xl">{site.phoneDisplay}</p>
        </a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="rounded-[1.6rem] bg-[#1f7a4d] p-6 text-white">
          <p className="text-xs uppercase tracking-[0.16em] text-white/80">WhatsApp</p>
          <p className="mt-2 font-display text-4xl">Send a date</p>
        </a>
        <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="rounded-[1.6rem] border border-[#e4d9c8] bg-white p-6 sm:col-span-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">Map</p>
          <p className="mt-2 text-lg">{site.addressLines.join(", ")}</p>
          <p className="mt-2 text-sm text-[#6d6458]">{site.mapLabel}</p>
        </a>
      </div>
    </>
  );
}
