import Link from "next/link";

export function Logo() {
  return (
    <Link href="/gallery" className="inline-flex items-center gap-2.5 text-[#1c1915]">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path d="M4 22c4-8 8-12 12-12s8 4 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 22h16M12 22v4h8v-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] tracking-tight">Chandni Lawn</span>
        <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-[#8c6a3d]">Jaipur</span>
      </span>
    </Link>
  );
}
