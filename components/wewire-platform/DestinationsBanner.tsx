/* eslint-disable @next/next/no-img-element */
import { Fraunces, Sora } from "next/font/google";
import "./destinations-banner.css";

/*
 * "Settled $3bn in transactions to 80+ destinations" card (Figma 293:40516): Fraunces SuperSoft heading,
 * a row of currency flags (Sora labels) and a "+74" counter. A page card, so it follows the theme;
 * the flags are pictures and keep their colours.
 */

// Regular Fraunces comes from app/layout.tsx (--font-fraunces); the italic "$3bn" needs the italic face.
const frauncesItalic = Fraunces({
  subsets: ["latin"],
  style: "italic",
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces-italic",
});
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

const A = "/assets/wewire-platform/destinations";

// Flags as drawn in Figma, except EURO: Figma used the Cook Islands artwork, so it uses the EU flag (eu.svg).
const DESTINATIONS = [
  { code: "USD", flag: "us" },
  { code: "GBP", flag: "gb" },
  { code: "AED", flag: "ae" },
  { code: "XAF", flag: "fr" },
  { code: "EURO", flag: "eu" },
  { code: "XOF", flag: "ml" },
];

export default function DestinationsBanner() {
  return (
    <div className={`wp-dest ${frauncesItalic.variable} ${sora.variable}`}>
      <p className="wp-dest__title">
        Settled <em className="wp-dest__accent">$3bn</em> in transactions to 80+ destinations
      </p>
      <ul className="wp-dest__list">
        {DESTINATIONS.map(({ code, flag }) => (
          <li key={code} className="wp-dest__item">
            <img className="wp-dest__flag" src={`${A}/${flag}.svg`} width={78} height={78} alt="" />
            <span className="wp-dest__code">{code}</span>
          </li>
        ))}
        <li className="wp-dest__item">
          <span className="wp-dest__more">
            +74<span className="sr-only"> more destinations</span>
          </span>
        </li>
      </ul>
    </div>
  );
}
