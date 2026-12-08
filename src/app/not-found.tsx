import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-[#8c6a3d]">Missing page</p>
      <h1 className="mt-3 font-display text-5xl">That room is not on the estate.</h1>
      <Link href="/venues" className="mt-6 inline-flex text-sm text-[#8c6a3d]">
        Back to spaces
      </Link>
    </div>
  );
}
