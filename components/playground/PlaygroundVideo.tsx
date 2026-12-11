"use client";

import { PLAYGROUND_PLAYBACK_RATE, applyPlaybackRate, keepLooping, prepareInlineVideo } from "@/lib/video";

/*
 * Plays only while the card is on screen and pauses when it leaves. Phones can only decode a few
 * videos at once, so letting all the Playground clips autoplay together leaves some of them blank.
 * Under reduced motion the poster shows instead.
 */
function setUp(video: HTMLVideoElement | null) {
  if (!video) return;
  prepareInlineVideo(video); // iPhones need the muted attribute to autoplay
  applyPlaybackRate(video, PLAYGROUND_PLAYBACK_RATE);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let inView = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !reduce) {
        video.play().catch(() => {
          /* Autoplay refused (e.g. Low Power Mode): the poster stays. */
        });
      } else if (!video.paused) {
        video.pause();
      }
    },
    { threshold: 0.1 },
  );
  observer.observe(video);
  // Back to the first frame if the browser ever stops at the end despite `loop`.
  const stopLooping = keepLooping(video, () => inView && !reduce);

  return () => {
    observer.disconnect();
    stopLooping();
    video.pause();
  };
}

/** Looping, muted card video, played at the Playground speed (1.6×, lib/video.ts) while on screen. */
export default function PlaygroundVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <video
      ref={setUp}
      className="playground-card__media"
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden="true"
      onLoadedMetadata={(e) => applyPlaybackRate(e.currentTarget, PLAYGROUND_PLAYBACK_RATE)}
    />
  );
}
