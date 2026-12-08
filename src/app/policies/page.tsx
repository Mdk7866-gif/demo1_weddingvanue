import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Policies",
  description: "Cancellation, music cutoff, vendor entry, and advance rules for the demo estate.",
};

const items = [
  ["Advance", "50% of lawn or hall rent holds a date. It adjusts against the final bill if the wedding is held."],
  ["Date change", "One change is free if the new date is open and requested 60 days prior. Inside 60 days, the advance stays with the original date."],
  ["Cancellation", "More than 90 days out, half the advance returns. Inside 90 days, the advance is not returned. This is demo policy copy, not a legal contract."],
  ["Music", "Lawn and driveway 10:00 pm. Courtyard amplified music 9:00 pm. Hall 11:30 pm."],
  ["Fire", "Havan and pheras fire on Chandni Lawn only. No fireworks. No nails in sandstone."],
  ["Vendors", "Outside décor, DJ, and photography are allowed via the east dock from 7:00 am. A vendor entry fee applies. Catering is in-house."],
  ["Overtime", "Each hour past cutoff is billed. Generator diesel is billed after 8 hours."],
  ["Guest count", "The higher of the minimum guarantee or the plated count is billed. Extra plates ordered after 8:00 pm carry a late-kitchen charge."],
];

export default function PoliciesPage() {
  return (
    <>
      <PageIntro
        kicker="Policies"
        title="Written down before the contract."
        lede="These rules are part of the demo, so a family can see the shape of a Jaipur estate agreement. They are not legal advice and not a booking."
      />
      <ol className="mx-auto grid max-w-6xl gap-3 px-4 sm:px-6">
        {items.map(([title, text], index) => (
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
