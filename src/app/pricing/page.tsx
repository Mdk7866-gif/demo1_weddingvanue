import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Indicative tariffs for Chandni Lawn, excluding GST.",
};

const rows = [
  ["Veg per plate", "₹1,450 – ₹2,200"],
  ["Non-veg per plate", "₹1,750 – ₹2,650"],
  ["Lawn rent", "₹2.4 lakh / slot"],
  ["Minimum guests", "200"],
  ["Date hold", "50% of lawn rent"],
];

export default function PricingPage() {
  return (
    <>
      <PageIntro
        kicker="Pricing"
        title="One lawn. One tariff band."
        lede="Indicative demo rates for Chandni Lawn, excluding GST. A muhurat weekend sits at the top of the band. A weekday in the off-season sits at the bottom. The visit locks the quote."
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid gap-3 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-[#e4d9c8] bg-white p-5">
              <dt className="text-sm text-[#8c6a3d]">{label}</dt>
              <dd className="mt-2 font-display text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <section className="rounded-[1.6rem] bg-white p-6">
            <h2 className="font-display text-3xl">Included</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6">
              <li>The lawn for one slot, exclusively</li>
              <li>House lighting and 8 hours of generator</li>
              <li>Bridal room, parking, and valet at peak hour</li>
              <li>Indoor hall only if rain moves the function</li>
            </ul>
          </section>
          <section className="rounded-[1.6rem] bg-[#1c1915] p-6 text-[#f6f1e8]">
            <h2 className="font-display text-3xl">Not included</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-[#efe6d8]">
              <li>Décor, mandap flowers, DJ</li>
              <li>Alcohol, permit fee, corkage</li>
              <li>Hours past 10:00 pm outdoors</li>
              <li>GST, and diesel after 8 generator hours</li>
            </ul>
          </section>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-[#4d463d]">
          Lawn rent is waived above 350 plates. These figures are sample rates for the demo, not a live quote.
        </p>
      </div>
    </>
  );
}
