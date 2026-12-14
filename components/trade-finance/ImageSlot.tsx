/* eslint-disable @next/next/no-img-element */
/*
 * A static picture on the Tokenized Trade Finance page (post screenshots, product exports from Figma).
 * Files live in public/assets/trade-finance/. width/height are the file's pixel size: they reserve the
 * box before the image loads (no layout shift) and set its aspect ratio; CSS scales it to the column.
 */

type Props = {
  /** Path under public/, e.g. "/assets/trade-finance/post-desmond.webp". */
  src: string;
  /** Alt text. For screenshots of posts, the post's words. */
  alt: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
};

export default function ImageSlot({ src, alt, width, height, caption, className }: Props) {
  const cls = ["cs-figure", "tf-slot", className].filter(Boolean).join(" ");

  return (
    <figure className={cls}>
      <img className="tf-slot__img" src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      {caption && <figcaption className="cs-caption">{caption}</figcaption>}
    </figure>
  );
}
