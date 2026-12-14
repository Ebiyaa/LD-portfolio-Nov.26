"use client";

import { useEffect, useRef } from "react";

/**
 * Over a project's video or card, the mouse cursor turns into a "Read Case Study" pill that follows it.
 * Only for a real mouse or trackpad (fine pointer with hover); touch screens keep the plain link.
 * Elements opt in with the `data-case-study-cursor` attribute (on Home, each project's visual).
 */
export default function CaseStudyCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pill = ref.current;
    if (!pill || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A separate flag on <html>: reusing the rows' attribute would make the whole page a "row".
    document.documentElement.dataset.caseStudyCursorOn = "";

    let x = 0, y = 0, cx = 0, cy = 0, frame = 0, shown = false;
    const place = () => {
      pill.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    };
    const tick = () => {
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      place();
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const over = (e.target as Element | null)?.closest?.("[data-case-study-cursor]");
      if (over && !shown) {
        // Appear right at the cursor rather than sliding in from where it last was.
        cx = x;
        cy = y;
        place();
      }
      if (Boolean(over) !== shown) {
        shown = Boolean(over);
        pill.dataset.shown = shown ? "true" : "false";
      }
      if (reduce) {
        cx = x;
        cy = y;
        place();
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };
    const hide = () => {
      shown = false;
      pill.dataset.shown = "false";
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      delete document.documentElement.dataset.caseStudyCursorOn;
    };
  }, []);

  return (
    <div ref={ref} className="case-study-cursor" data-shown="false" aria-hidden="true">
      Read Case Study
    </div>
  );
}
