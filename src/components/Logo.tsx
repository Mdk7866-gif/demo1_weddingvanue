import Link from "next/link";

export function Logo({ tone = "ink" }: { tone?: "ink" | "ivory" }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${tone === "ivory" ? "text-[#f6f1e8]" : "text-[#1c1915]"}`}
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path
          d="M5 26.5V15.2C5 9.2 9.6 5 16 5s11 4.2 11 10.2v11.3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M11.5 26.5V17.2h9v9.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="12.2" r="1.1" fill="currentColor" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] tracking-tight">Aamari Kothi</span>
        <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-[#8c6a3d]">
          Chandwaji
        </span>
      </span>
    </Link>
  );
}
