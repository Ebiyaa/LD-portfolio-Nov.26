/** Playback speed for the site's videos (screen recordings read better a bit faster). */
export const VIDEO_PLAYBACK_RATE = 1.8;

/** Playback speed for the Playground card clips (components/playground/PlaygroundVideo). */
export const PLAYGROUND_PLAYBACK_RATE = 1.6;

/** Apply a playback speed. defaultPlaybackRate keeps it after the browser (re)loads the source. */
export function applyPlaybackRate(video: HTMLVideoElement | null, rate = VIDEO_PLAYBACK_RATE) {
  if (!video) return;
  video.defaultPlaybackRate = rate;
  video.playbackRate = rate;
}

/**
 * Make a video muted and inline as attributes as well as properties. React only sets the `muted`
 * property, so a video created after a page change (client-side navigation) has no `muted`
 * attribute, and iPhones then refuse to autoplay it. Call before the first play().
 */
export function prepareInlineVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
}

/** A video counts as "at the end" within this many seconds of its duration. */
const END_EPSILON = 0.15;

/**
 * Backstop for the `loop` attribute: some browsers (notably Safari, and others after a stall or a
 * background tab) can still stop on the last frame. When a video ends, or pauses right at its end,
 * jump back to the start and keep playing — but only if `shouldPlay()` says it should be playing
 * (e.g. it's on screen and the visitor hasn't paused it). Returns a cleanup function.
 */
export function keepLooping(video: HTMLVideoElement, shouldPlay: () => boolean = () => true) {
  const atEnd = () =>
    video.ended || (Number.isFinite(video.duration) && video.currentTime >= video.duration - END_EPSILON);

  const restart = () => {
    if (!atEnd() || !shouldPlay()) return;
    video.currentTime = 0;
    video.play().catch(() => {
      /* Autoplay refused: the first frame shows. */
    });
  };

  video.addEventListener("ended", restart);
  video.addEventListener("pause", restart);
  return () => {
    video.removeEventListener("ended", restart);
    video.removeEventListener("pause", restart);
  };
}
