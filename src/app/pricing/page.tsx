import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { tariffs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Indicative veg and non-veg plates, lawn rent, GST, and what is not included.",
};

const included = ["Venue for the booked slot", "Basic house lighting", "Bridal room", "In-house parking for 220 cars", "Generator for 8 hours"];
const excluded = ["Décor and floral mandap", "DJ, dhol band, artist", "Alcohol and permit fee", "Corkage", "Hours past cutoff", "Diesel after 8 generator hours", "GST"];

export default function PricingPage() {
  return (
    <>
      <PageIntro
        kicker="Pricing"
        title="Starting bands. GST extra. Visit locks the quote."
        lede="These are fictional demo tariffs for Aamari Kothi, written the way an honest Jaipur estate should publish them. They are not a live quote, and they are not a city average."
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tariffs.map((row) => (
            <div key={row.label} className="rounded-2xl border border-[#e4d9c8] bg-white p-5">
              <dt className="text-sm text-[#8c6a3d]">{row.label}</dt>
              <dd className="mt-2 font-display text-3xl">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <section className="rounded-[1.6rem] bg-white p-6">
            <h2 className="font-display text-3xl">Included</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-[1.6rem] bg-[#1c1915] p-6 text-[#f6f1e8]">
            <h2 className="font-display text-3xl">Not included</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-[#efe6d8]">
              {excluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-[#4d463d]">
          Lawn rent is waived when the plate count crosses 350. October–March and muhurat weekends use the top of each band. A weekday in the off-season uses the bottom. Holding a date takes 50% of the lawn or hall rent. Plates are billed on the guarantee or the actual count, whichever is higher.
        </p>
        <Link href="/visit" className="mt-6 inline-flex h-11 items-center rounded-full bg-[#1c1915] px-5 text-sm text-[#f6f1e8]">
          Ask for your date’s band
        </Link>
      </div>
    </>
  );
}
