"use client";

import { useState } from "react";
import { MediaImage } from "@/components/MediaImage";
import { gallery } from "@/lib/content";

const filters = ["All", "Empty space", "Functions", "Food", "Stay", "Estate"] as const;

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const items = gallery.filter((item) => filter === "All" || item.tag === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
      <div className="flex gap-2 overflow-x-auto pb-4" role="tablist" aria-label="Gallery filters">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={`h-10 shrink-0 rounded-full px-4 text-sm ${
              filter === item ? "bg-[#1c1915] text-[#f6f1e8]" : "border border-[#e4d9c8] bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <figure key={item.src} className="overflow-hidden rounded-[1.4rem] border border-[#e4d9c8] bg-white">
            <MediaImage src={item.src} alt={item.alt} width={item.width} height={item.height} />
            <figcaption className="px-4 py-3 text-sm text-[#4d463d]">
              <span className="text-[#8c6a3d]">{item.tag}. </span>
              {item.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
