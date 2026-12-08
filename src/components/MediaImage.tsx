"use client";

import { useState } from "react";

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
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  return (
    <div
      className={`relative overflow-hidden bg-[#e7dfd2] ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {status !== "ready" ? (
        <div className="absolute inset-0 grid place-items-center" role="status">
          <span className="px-4 text-center text-xs uppercase tracking-[0.18em] text-[#8c6a3d]">
            {status === "error" ? "Photo unavailable" : "Loading photo"}
          </span>
        </div>
      ) : null}
      {status === "error" ? null : (
        <img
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
