import Link from "next/link";

export function PageIntro({
  kicker,
  title,
  lede,
  back,
}: {
  kicker: string;
  title: string;
  lede: string;
  back?: { href: string; label: string };
}) {
  return (
    <header className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16">
      {back ? (
        <Link href={back.href} className="text-sm text-[#8c6a3d] hover:underline">
          {back.label}
        </Link>
      ) : null}
      <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#8c6a3d]">{kicker}</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-[#1c1915] sm:text-6xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#4d463d] sm:text-lg">{lede}</p>
    </header>
  );
}
