/*
 * Playground cards (Figma 294:42501), in display order.
 *
 * `size` sets the card's footprint on the desktop grid: "sm" = a quarter of the row, "lg" = a third.
 * Every card is 16:9. The design alternates a row of 4 "sm" with a row of 3 "lg";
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
  {
    label: "Link preview interaction",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/preview-interaction.mp4",
      poster: "/assets/playground/preview-interaction.jpg",
    },
  },
  {
    label: "Block quote",
    size: "sm",
    media: { type: "image", src: "/assets/playground/block-quote.jpg" },
  },
  {
    label: "WeWire website with phone tilt",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/website-phone-tilt.mp4",
      poster: "/assets/playground/website-phone-tilt.jpg",
    },
  },
  {
    label: "New website interaction",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/new-website.mp4",
      poster: "/assets/playground/new-website.jpg",
    },
  },

  {
    label: "Conditional flows",
    size: "lg",
    media: {
      type: "video",
      src: "/assets/playground/conditional-flows.mp4",
      poster: "/assets/playground/conditional-flows.jpg",
    },
  },
  {
    label: "Dashboard line chart",
    size: "lg",
    media: {
      type: "video",
      src: "/assets/playground/line-chart.mp4",
      poster: "/assets/playground/line-chart.jpg",
    },
  },
  {
    label: "Mobile app screens",
    size: "lg",
    media: { type: "image", src: "/assets/playground/mobile.jpg" },
  },

  {
    label: "Echo Capsule mobile app",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/echo-mobile.mp4",
      poster: "/assets/playground/echo-mobile.jpg",
    },
  },
  {
    label: "3D printing",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/3d-printing.mp4",
      poster: "/assets/playground/3d-printing.jpg",
    },
  },
  {
    label: "Invoice",
    size: "sm",
    media: { type: "image", src: "/assets/playground/invoice.jpg" },
  },
  {
    label: "Range slider",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/slider.mp4",
      poster: "/assets/playground/slider.jpg",
    },
  },

  {
    label: "Application query",
    size: "lg",
    media: {
      type: "video",
      src: "/assets/playground/application-query.mp4",
      poster: "/assets/playground/application-query.jpg",
    },
  },
  {
    label: "Website menu interaction",
    size: "lg",
    media: {
      type: "video",
      src: "/assets/playground/menu-interaction.mp4",
      poster: "/assets/playground/menu-interaction.jpg",
    },
  },
  {
    label: "wire.co",
    size: "lg",
    media: {
      type: "video",
      src: "/assets/playground/wire-co.mp4",
      poster: "/assets/playground/wire-co.jpg",
    },
  },
  {
    label: "Side menu scroll",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/side-menu-scroll.mp4",
      poster: "/assets/playground/side-menu-scroll.jpg",
    },
  },
  {
    label: "Palm pad",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/palm-pad.mp4",
      poster: "/assets/playground/palm-pad.jpg",
    },
  },
  {
    label: "Card sorting",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/card-sorting.mp4",
      poster: "/assets/playground/card-sorting.jpg",
    },
  },
  {
    label: "Biometric gait",
    size: "sm",
    media: {
      type: "video",
      src: "/assets/playground/biometric-gait.mp4",
      poster: "/assets/playground/biometric-gait.jpg",
    },
  },
];
