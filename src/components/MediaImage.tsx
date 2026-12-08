"use client";

import { useEffect, useRef, useState } from "react";

type MediaImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

export function MediaImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
}: MediaImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    setStatus("loading");
    const image = imageRef.current;
    if (!image) return;
    if (image.complete && image.naturalWidth > 0) setStatus("ready");
    else if (image.complete && image.naturalWidth === 0) setStatus("error");
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-[#e7dfd2] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {status !== "ready" ? (
        <div className="absolute inset-0" role="status" aria-live="polite">
          <div className="media-shimmer absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-0 grid place-items-center gap-3">
            {status === "error" ? (
              <span className="px-4 text-center text-sm text-[#6d6458]">Photo unavailable</span>
            ) : (
              <>
                <span className="media-spinner" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.18em] text-[#8c6a3d]">Loading photo</span>
              </>
            )}
          </div>
        </div>
      ) : null}
      {status === "error" ? null : (
        <img
          ref={imageRef}
          key={src}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            status === "ready" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
