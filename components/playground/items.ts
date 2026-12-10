/*
 * Playground cards (Figma 294:42501), in display order.
 *
 * `size` sets the card's footprint on the desktop grid: "sm" = a quarter of the row (333 × 300 in
 * Figma), "lg" = a third (450 × 350). The design alternates a row of 4 "sm" with a row of 3 "lg";
 * keep that rhythm when adding cards so every row fills edge to edge.
 *
 * A card with no `media` shows the empty placeholder. To fill one in, put the file in
 * public/assets/playground/ and add `media`:
 *
 *   // still image
 *   { label: "3d printing", size: "sm",
 *     media: { type: "image", src: "/assets/playground/3d-printing.jpg", alt: "Printed bracket on the bed" } },
 *
 *   // looping, muted, autoplaying clip (poster is optional, shown until the video loads)
 *   { label: "preview interaction", size: "sm",
 *     media: { type: "video", src: "/assets/playground/preview-interaction.mp4",
 *              poster: "/assets/playground/preview-interaction.jpg" } },
 */

export type PlaygroundMedia =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; poster?: string };

export type PlaygroundItem = {
  label: string;
  size: "sm" | "lg";
  media?: PlaygroundMedia;
};

export const PLAYGROUND_ITEMS: PlaygroundItem[] = [
  { label: "preview interaction", size: "sm" },
  { label: "dashboard line chart reload", size: "sm" },
  { label: "wewire sample website with phone tilt", size: "sm" },
  { label: "new website interaction", size: "sm" },

  { label: "side menu scroll interaction", size: "lg" },
  { label: "sculpta website", size: "lg" },
  { label: "from roots", size: "lg" },

  { label: "mobile app screen interaction", size: "sm" },
  { label: "3d printing", size: "sm" },
  { label: "bench testing", size: "sm" },
  { label: "wise.co", size: "sm" },

  { label: "sculpta website", size: "lg" },
  { label: "side menu scroll interaction", size: "lg" },
  { label: "from roots", size: "lg" },
];
