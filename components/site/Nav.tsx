"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./nav.css";

const ITEMS: { label: string; short?: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Playground", href: "/playground" },
  { label: "Learnings", href: "/learnings" },
  { label: "About Ebi", short: "About", href: "/about" },
];

/** Floating pill nav (Figma "After-Scroll"), fixed at the top of every page. */
export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="nav">
      <nav className="nav__pill" aria-label="Main">
        <Link href="/" className="nav__avatar" aria-label="Ebi-Yaa Kwaw, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/shared/avatar.png" alt="" width={40} height={40} />
        </Link>
        <ul className="nav__items">
          {ITEMS.map((item) => {
            const active = item.href === pathname;
            return (
              <li key={item.label}>
                <Link href={item.href} className="nav__item" aria-current={active ? "page" : undefined}>
                  {item.short ? (
                    <>
                      <span className="nav__label-long">{item.label}</span>
                      <span className="nav__label-short" aria-hidden="true">
                        {item.short}
                      </span>
                    </>
                  ) : (
                    item.label
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        {/* Always goes to the Connect section on Home: an in-page glide there, a page change elsewhere. */}
        {pathname === "/" ? (
          <a href="#connect" className="nav__cta">
            Connect
          </a>
        ) : (
          <Link href="/#connect" className="nav__cta">
            Connect
          </Link>
        )}
      </nav>
    </header>
  );
}
