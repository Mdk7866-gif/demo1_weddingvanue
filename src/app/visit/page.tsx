import type { Metadata } from "next";
import { EnquireForm } from "@/components/EnquireForm";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description: "Plan a site visit or send a wedding date on WhatsApp.",
};

export default function VisitPage() {
  return (
    <>
      <PageIntro
        kicker="Visit"
        title="The date is not booked on this page."
        lede="Tell us the day, the guest count, and the functions. We reply on WhatsApp with which spaces fit and the starting band for that date. You hold the date after a walk-through."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr]">
        <EnquireForm />
        <aside className="rounded-[1.6rem] border border-[#e4d9c8] bg-white p-6">
          <h2 className="font-display text-3xl">Visit slots</h2>
          <p className="mt-3 text-sm leading-6 text-[#4d463d]">
            {site.hours}. Evenings are for weddings already on the lawn, so we do not schedule visits after 6:00 pm.
          </p>
          <p className="mt-4 text-sm leading-6">
            Call <a className="text-[#8c6a3d]" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> if the family is already in the car.
          </p>
          <a className="mt-5 inline-flex text-sm text-[#8c6a3d]" href={site.mapUrl} target="_blank" rel="noopener noreferrer">
            {site.mapLabel}
          </a>
        </aside>
      </div>
    </>
  );
}
