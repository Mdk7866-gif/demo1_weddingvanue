import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Seated capacity, rain backup, music cutoff, deposits, and vendor rules.",
};

export default function FaqsPage() {
  return (
    <>
      <PageIntro
        kicker="FAQs"
        title="The questions families ask before the uncle does."
        lede="Capacity, fire, rain, music, and what the quote leaves out. If your date is a muhurat weekend, still ask — the band moves."
      />
      <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:px-6">
        {faqs.map((item) => (
          <details key={item.q} className="rounded-2xl border border-[#e4d9c8] bg-white px-5 py-4">
            <summary className="cursor-pointer text-base font-medium">{item.q}</summary>
            <p className="mt-3 text-sm leading-6 text-[#4d463d]">{item.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
