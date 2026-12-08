"use client";

import { useMemo, useState } from "react";
import { MediaImage } from "@/components/MediaImage";
import { filters, gallery, type GalleryTag } from "@/lib/gallery";

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const items = useMemo(
    () => gallery.filter((item) => filter === "All" || item.tag === filter),
    [filter],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-5" role="tablist" aria-label="Filter photographs">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={`h-11 shrink-0 rounded-full px-4 text-sm ${
              filter === item ? "bg-[#1c1915] text-[#f6f1e8]" : "border border-[#e4d9c8] bg-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="pb-4 text-sm text-[#6d6458]">{items.length} photographs · {filter === "All" ? "the whole lawn" : filter.toLowerCase()}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item, index) => (
          <figure key={item.src} className="overflow-hidden rounded-[1.4rem] border border-[#e4d9c8] bg-white">
            <MediaImage
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              priority={index < 2}
            />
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

export type { GalleryTag };
