"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { cn } from "@/lib/cn";
import { assetPath } from "@/lib/assetPath";

type AssetImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  label?: string;
};

export default function AssetImage({
  src,
  alt,
  className,
  imgClassName,
  label,
}: AssetImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "asset-fallback flex h-full min-h-40 w-full items-center justify-center px-6 text-center text-xs uppercase tracking-[0.22em] text-mist",
          className,
        )}
      >
        {label ?? `Добавьте ассет: ${src}`}
      </div>
    );
  }

  return (
    <img
      src={assetPath(src)}
      alt={alt}
      className={cn("h-full w-full object-cover", className, imgClassName)}
      onError={() => setFailed(true)}
    />
  );
}
