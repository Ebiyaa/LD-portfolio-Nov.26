"use client";

/*
 * Muted, looping case-study video in a fixed-aspect media box (Figma media areas: 1019×600, 8px radius).
 * - Plays only while it is on screen (IntersectionObserver) and pauses when it leaves.
 * - Never starts on its own under prefers-reduced-motion: the poster shows until the visitor presses play.
 * - A small play/pause button is shown unless `controls={false}` (e.g. inside a link, where a button
 *   isn't allowed); then it simply plays while in view.
 * - If the file is missing (404) or can't be decoded, the sized box stays with a --surface background
 *   and the video and button are hidden, so the layout never breaks.
 * Autoplay is driven by play() from the observer rather than the autoplay attribute, which would start
 * playback off screen and ignore reduced motion.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { applyPlaybackRate, keepLooping, prepareInlineVideo } from "@/lib/video";
import "./case-study-video.css";

type Props = {
  src: string;
  poster?: string;
  /** Accessible name of the video (also used in the play/pause button label). */
  label: string;
  /** Design size of the media area; sets the aspect ratio (default 1019×600). */
  width?: number;
  height?: number;
  className?: string;
  /** Show the play/pause button (default true). */
  controls?: boolean;
};

export default function CaseStudyVideo({
  src,
  poster,
  label,
  width = 1019,
  height = 600,
  className,
  controls = true,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Whether the video should play while it's in view: on by default, off under reduced motion,
  // and set by the visitor through the button.
  const wantsPlay = useRef(true);
  const inView = useRef(false);

  const sync = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    if (wantsPlay.current && inView.current) {
      video.play().catch(() => {
        /* Autoplay refused or source unusable: keep the poster. */
      });
    } else if (!video.paused) {
      video.pause();
    }
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    prepareInlineVideo(video); // iPhones need the muted attribute to autoplay
    applyPlaybackRate(video); // site-wide speed (lib/video.ts)

    // The error event may have fired before hydration, so check for an error as well as listening.
    // Not networkState: a video just added by a page change reports NETWORK_NO_SOURCE while the
    // browser is still picking its file (Safari), which used to blank the Home videos on return.
    if (video.error) {
      setFailed(true);
      return;
    }
    const onError = () => setFailed(true);
    video.addEventListener("error", onError);
    // Back to the first frame if the browser ever stops at the end despite `loop`.
    const stopLooping = keepLooping(video, () => wantsPlay.current && inView.current);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    wantsPlay.current = !motion.matches;
    const onMotionChange = () => {
      if (motion.matches) wantsPlay.current = false;
      sync();
    };
    motion.addEventListener("change", onMotionChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener("error", onError);
      stopLooping();
      motion.removeEventListener("change", onMotionChange);
      video.pause();
    };
  }, [sync]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    wantsPlay.current = video.paused;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const cls = ["cs-video", failed && "cs-video--failed", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} style={{ aspectRatio: `${width} / ${height}` }}>
      {!failed && (
        <>
          <video
            ref={ref}
            className="cs-video__media"
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={label}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {controls && (
            <button
              type="button"
              className="cs-video__toggle"
              onClick={toggle}
              aria-label={
                playing ? `Pause video: ${label}` : `Play video: ${label}`
              }
            >
              {playing ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                >
                  <rect
                    x="2.5"
                    y="2"
                    width="3"
                    height="10"
                    rx="1"
                    fill="currentColor"
                  />
                  <rect
                    x="8.5"
                    y="2"
                    width="3"
                    height="10"
                    rx="1"
                    fill="currentColor"
                  />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                >
                  <path
                    d="M4 2.4v9.2a.6.6 0 0 0 .92.5l7.06-4.6a.6.6 0 0 0 0-1L4.92 1.9A.6.6 0 0 0 4 2.4Z"
                    fill="currentColor"
                  />
                </svg>
              )}
            </button>
          )}
        </>
      )}
    </div>
  );
}
