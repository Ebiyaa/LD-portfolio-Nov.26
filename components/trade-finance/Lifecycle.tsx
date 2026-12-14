/* eslint-disable @next/next/no-img-element */
/*
 * "Mapping out how a deal moves through WeWire Invest": the five-step deal diagram from Figma
 * (319:38911), shown as the exported picture. The steps are repeated as a list for screen readers.
 * Below 640px the picture keeps a readable width and scrolls sideways inside its own box.
 */

const STEPS = [
  { who: "Issuer", title: "Raise against a deal", body: "A business submits one specific trade deal it needs working capital for." },
  { who: "WeWire", title: "Mint the deal", body: "The deal gets its own token. The goods sit in a bonded warehouse." },
  { who: "Investors", title: "Subscribe", body: "Eligible investors fund the deal from their WeWire wallet until the raise is full." },
  { who: "Issuer", title: "Drawdown", body: "The raise is paid out to the issuer to buy and move the goods." },
  { who: "Investors", title: "Repay & pay out", body: "The issuer repays. Investors get principal plus interest back in their wallet." },
];

export default function Lifecycle() {
  return (
    <figure className="tf-lifecycle">
      <figcaption className="tf-lifecycle__title">Mapping out how a deal moves through WeWire Invest</figcaption>
      <div className="tf-lifecycle__scroller">
        <img
          className="tf-lifecycle__img"
          src="/assets/trade-finance/lifecycle.webp"
          alt=""
          width={2038}
          height={510}
          loading="lazy"
          decoding="async"
        />
      </div>
      <ol className="sr-only">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            {`${s.title} (${s.who}, ${i < 3 ? "phase 1 build" : "phase 2"}): ${s.body}`}
          </li>
        ))}
      </ol>
    </figure>
  );
}
