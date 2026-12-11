"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./nav.css";

const ITEMS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Playground", href: "/playground" },
  { label: "Learnings", href: "/learnings" },
  { label: "About Ebi", href: "/about" },
];

/**
 * Floating pill nav (Figma "After-Scroll"), fixed at the top of every page.
 * Phones (≤ 640px): the pill spans the width with the avatar and full name on the left and the green
 * button on the right as the menu button; it opens the links, Connect included, as a list that drops
 * down inside the pill. It closes on a link, Escape or a tap outside.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const close = () => setOpen(false);
  // Always goes to the Connect section on Home: an in-page glide there, a page change elsewhere.
  const connectHref = pathname === "/" ? "#connect" : "/#connect";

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
            {/* Phones only: Connect moves into the menu (the green button becomes the menu button). */}
            <li className="nav__menu-connect">
              {pathname === "/" ? (
                <a href={connectHref} className="nav__item" onClick={close}>
                  Connect
                </a>
              ) : (
                <Link href={connectHref} className="nav__item" onClick={close}>
                  Connect
                </Link>
              )}
            </li>
          </ul>
        </div>
        {pathname === "/" ? (
          <a href={connectHref} className="nav__cta" onClick={close}>
            Connect
          </a>
        ) : (
          <Link href={connectHref} className="nav__cta" onClick={close}>
            Connect
          </Link>
        )}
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
      </nav>
    </header>
  );
}
