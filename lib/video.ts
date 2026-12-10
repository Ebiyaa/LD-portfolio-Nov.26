/** Playback speed for every video on the site (screen recordings read better a bit faster). */
export const VIDEO_PLAYBACK_RATE = 1.8;

/** Apply the site playback speed. defaultPlaybackRate keeps it after the browser (re)loads the source. */
export function applyPlaybackRate(video: HTMLVideoElement | null) {
  if (!video) return;
  video.defaultPlaybackRate = VIDEO_PLAYBACK_RATE;
  video.playbackRate = VIDEO_PLAYBACK_RATE;
}
