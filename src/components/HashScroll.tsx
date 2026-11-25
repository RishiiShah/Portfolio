"use client";

import { useEffect } from "react";

/** Smooth in-page jumps that land under the fixed nav and move focus. */
export function HashScroll() {
  useEffect(() => {
    const go = (id: string, push: boolean) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (push) history.pushState(null, "", `#${id}`);
      if (!el.hasAttribute("tabindex")) el.tabIndex = -1;
      // preventScroll + no focusVisible: avoid accent outline flash on the section box
      el.focus({ preventScroll: true });
      return true;
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const id = decodeURIComponent(href.slice(1));
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      go(id, true);
    };

    const onHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) go(id, false);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    if (location.hash.length > 1) {
      requestAnimationFrame(() => onHash());
    }
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  return null;
}
