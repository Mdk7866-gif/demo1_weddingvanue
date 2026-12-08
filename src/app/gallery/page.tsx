import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of Chandni Lawn in Chandwaji — exterior, interior, functions, dining, and stay.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs uppercase tracking-[0.2em] text-[#8c6a3d]">Chandwaji · one lawn</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">Chandni Lawn</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#4d463d] sm:text-lg">
        This is the only venue. Filter the photographs by where they sit: the open lawn, the rooms behind it, the functions, the food, or the night’s stay.
      </p>
      <div className="mt-8">
        <GalleryGrid />
      </div>
    </div>
  );
}
