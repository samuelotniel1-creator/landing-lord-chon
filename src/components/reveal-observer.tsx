"use client";

import { useEffect } from "react";

/**
 * Activa las entradas al hacer scroll. El contenido es visible por defecto;
 * solo se oculta cuando este script corre (clase .js en <html>).
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    // Lo que ya está en pantalla aparece sin esperar.
    for (const el of items) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) el.classList.add("is-in");
      else io.observe(el);
    }
    root.classList.add("js");
    return () => io.disconnect();
  }, []);
  return null;
}
