"use client";

/*
 * Light / dark switch (Figma "theme pill", 92×48, bottom-right of every page).
 * The theme lives on <html data-theme>, set before paint by the script in app/layout.tsx
 * (saved choice, else the system setting). Choosing here saves it and stops following the system.
 */
import { useEffect, useSyncExternalStore } from "react";
import { LuMoon, LuSun } from "react-icons/lu";
import "./theme-toggle.css";

type Theme = "light" | "dark";
const THEME_KEY = "theme";

// <html data-theme> is the single source of truth; components read it as an external store.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = (): Theme | null => null; // unknown until the browser has the attribute

function apply(theme: Theme) {
  const html = document.documentElement;
  html.classList.add("theme-transition");
  html.dataset.theme = theme;
  window.setTimeout(() => html.classList.remove("theme-transition"), 400);
}

function savedTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, getServerTheme);

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = (e: MediaQueryListEvent) => {
      if (!savedTheme()) apply(e.matches ? "dark" : "light");
    };
    media.addEventListener("change", onSystem);
    return () => media.removeEventListener("change", onSystem);
  }, []);

  const choose = (next: Theme) => {
    if (next === theme) return;
    apply(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  };

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Colour theme" data-theme-state={theme ?? undefined}>
      <span className="theme-toggle__thumb" aria-hidden="true" />
      <button
        type="button"
        role="radio"
        aria-checked={theme === "light"}
        aria-label="Light theme"
        className="theme-toggle__option"
        onClick={() => choose("light")}
      >
        <LuSun aria-hidden="true" />
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={theme === "dark"}
        aria-label="Dark theme"
        className="theme-toggle__option"
        onClick={() => choose("dark")}
      >
        <LuMoon aria-hidden="true" />
      </button>
    </div>
  );
}
