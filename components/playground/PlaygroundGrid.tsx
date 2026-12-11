import { PLAYGROUND_ITEMS, type PlaygroundItem } from "./items";
import PlaygroundVideo from "./PlaygroundVideo";
import "./playground.css";

function CardMedia({ media }: { media: NonNullable<PlaygroundItem["media"]> }) {
  if (media.type === "video") {
    return <PlaygroundVideo src={media.src} poster={media.poster} />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="playground-card__media" src={media.src} alt={media.alt ?? ""} loading="lazy" />;
}

/** Playground grid (Figma 294:42386): labelled cards, one per interaction demo. */
export default function PlaygroundGrid({ items = PLAYGROUND_ITEMS }: { items?: PlaygroundItem[] }) {
  return (
    <section className="playground" aria-label="Playground">
      {/* data-no-reveal: the cards show straight away, without the site's scroll fade-in (components/motion/Reveal). */}
      <ul className="playground__grid" data-no-reveal>
        {items.map((item, i) => {
          // An image or video fills the whole card edge to edge; its label becomes a pill that appears on hover.
          const filled = Boolean(item.media);
          const cls = ["playground-card", `playground-card--${item.size}`, filled && "playground-card--filled"]
            .filter(Boolean)
            .join(" ");
          return (
            <li key={`${item.label}-${i}`} className={cls}>
              <p className={filled ? "playground-card__pill" : "playground-card__label"}>{item.label}</p>
              {item.media && (
                <div className="playground-card__body">
                  <CardMedia media={item.media} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
