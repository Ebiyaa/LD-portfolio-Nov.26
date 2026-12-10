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
    <section className="playground container" aria-label="Playground">
      <ul className="playground__grid">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className={`playground-card playground-card--${item.size}`}>
            <p className="playground-card__label">{item.label}</p>
            {item.media && (
              <div className="playground-card__body">
                <CardMedia media={item.media} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
