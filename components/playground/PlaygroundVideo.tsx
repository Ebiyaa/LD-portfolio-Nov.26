"use client";

import { PLAYGROUND_PLAYBACK_RATE, applyPlaybackRate, keepLooping } from "@/lib/video";

/** Playground speed, plus a restart if the browser ever stops at the last frame despite `loop`. */
function setUp(video: HTMLVideoElement | null) {
  if (!video) return;
  applyPlaybackRate(video, PLAYGROUND_PLAYBACK_RATE);
  return keepLooping(video);
}

/** Looping, muted card video, played at the Playground speed (1.6×, lib/video.ts). */
export default function PlaygroundVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <video
      ref={setUp}
      className="playground-card__media"
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden="true"
      onLoadedMetadata={(e) => applyPlaybackRate(e.currentTarget, PLAYGROUND_PLAYBACK_RATE)}
    />
  );
}
