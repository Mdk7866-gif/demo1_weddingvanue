import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { functions, policies, spaces, tariffs } from "@/lib/content";
import { site, whatsappHref } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pt-14">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#8c6a3d]">Chandwaji · 18 km from Jaipur airport</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] text-[#1c1915] sm:text-7xl">
            A lawn that does not compete with the wedding.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#4d463d]">
            Aamari Kothi is one estate for haldi, mehendi, pheras, sangeet, and reception. You see the empty rooms first. The tariff band is on the page, not hidden behind a poem.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/visit" className="inline-flex h-12 items-center rounded-full bg-[#1c1915] px-5 text-sm text-[#f6f1e8]">
              Plan a visit
            </Link>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full border border-[#1c1915] px-5 text-sm"
            >
              Check a date
            </a>
          </div>
        </div>
        <MediaImage
          src="/images/venue/hero-lawn.webp"
          alt="Dusk at Chandni Lawn, with a low mandap, brass lanterns, and the haveli behind"
          width={1600}
          height={1000}
          priority
          className="rounded-[2rem]"
        />
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {policies.map((item) => (
            <li key={item.label} className="rounded-2xl border border-[#e4d9c8] bg-white px-4 py-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">{item.label}</p>
              <p className="mt-1 text-sm">{item.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8c6a3d]">Spaces</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl">Three rooms. Real numbers.</h2>
          </div>
          <Link href="/venues" className="hidden text-sm text-[#8c6a3d] sm:inline">
            All spaces
          </Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {spaces.map((space) => (
            <Link
              key={space.slug}
              href={`/venues/${space.slug}`}
              className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-[#e4d9c8] bg-white"
            >
              <MediaImage src={space.image} alt={space.imageAlt} width={space.width} height={space.height} />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3d]">{space.kind}</p>
                <h3 className="mt-2 font-display text-3xl">{space.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4d463d]">{space.summary}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-[#8c6a3d]">Seated</dt>
                    <dd>{space.seated}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8c6a3d]">Floating</dt>
                    <dd>{space.floating}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8c6a3d]">Area</dt>
                    <dd>{space.sqft} sq ft</dd>
                  </div>
                  <div>
                    <dt className="text-[#8c6a3d]">Best for</dt>
                    <dd>{space.bestFor[0]}</dd>
                  </div>
                </dl>
                <span className="mt-5 text-sm text-[#8c6a3d] group-hover:underline">View this space</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[#8c6a3d]">A wedding, not one evening</p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl">Which function sits where.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {functions.map((item) => (
            <Link key={item.name} href={item.href} className="overflow-hidden rounded-[1.5rem] border border-[#e4d9c8] bg-white">
              <MediaImage src={item.image} alt={item.alt} width={item.width} height={item.height} />
              <div className="p-4">
                <h3 className="font-display text-2xl">{item.name}</h3>
                <p className="text-sm text-[#8c6a3d]">{item.space}</p>
                <p className="mt-2 text-sm leading-6 text-[#4d463d]">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] bg-[#1c1915] px-5 py-8 text-[#f6f1e8] sm:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#c4a574]">Indicative tariffs · excl. GST</p>
          <h2 className="mt-2 font-display text-4xl">A band, not a shopping cart.</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tariffs.map((row) => (
              <div key={row.label} className="border-t border-[#3f3830] pt-3">
                <dt className="text-sm text-[#d9cbb8]">{row.label}</dt>
                <dd className="mt-1 text-lg">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-[#d9cbb8]">
            Lawn rent is waived above 350 plates. Peak muhurat weekends sit at the top of the band. {site.name} confirms a date only after a visit. These figures are demo sample rates.
          </p>
          <Link href="/pricing" className="mt-6 inline-flex h-11 items-center rounded-full bg-[#f6f1e8] px-5 text-sm text-[#1c1915]">
            Read what is included
          </Link>
        </div>
      </section>
    </>
  );
}
