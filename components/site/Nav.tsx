"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LINKS } from "@/lib/links";
import "./nav.css";

const ITEMS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Playground", href: "/playground" },
  // Hidden until the article is finished: also rename app/_learnings back to app/learnings.
  // { label: "Learnings", href: "/learnings" },
  { label: "About Ebi", href: "/about" },
];

/**
 * Floating pill nav (Figma "After-Scroll"), fixed at the top of every page. Connect emails Ebi-Yaa.
 * Phones (≤ 640px): the pill spans the width with the avatar and full name on the left and the green
 * Connect button on the right. A round menu button sits outside the pill; it opens the links as a card
 * that drops down below the bar, and closes on a link, Escape or a tap outside.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={open ? "nav nav--open" : "nav"}>
      <nav className="nav__pill" aria-label="Main">
        <Link href="/" className="nav__avatar" aria-label="Ebi-Yaa Kwaw, home" onClick={close}>
          <span className="nav__avatar-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/shared/avatar.png" alt="" width={40} height={40} />
          </span>
          <span className="nav__name" aria-hidden="true">
            Ebi-Yaa Kwaw
          </span>
        </Link>
        <div className="nav__menu" id="nav-menu">
          <ul className="nav__items">
            {ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="nav__item"
                  aria-current={item.href === pathname ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <a href={LINKS.email.href} className="nav__cta" onClick={close}>
          Connect
        </a>
      </nav>
      {/* Phones only: the menu button sits outside the pill. */}
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="nav-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="nav__toggle-bar" aria-hidden="true" />
        <span className="nav__toggle-bar" aria-hidden="true" />
      </button>
    </header>
  );
}
