"use client";

import { applyPlaybackRate } from "@/lib/video";

/** Looping, muted card video, played at the site speed (lib/video.ts). */
export default function PlaygroundVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <video
      ref={applyPlaybackRate}
      className="playground-card__media"
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden="true"
      onLoadedMetadata={(e) => applyPlaybackRate(e.currentTarget)}
    />
  );
}
