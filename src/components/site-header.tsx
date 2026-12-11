"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#paquetes", label: "Paquetes" },
  { href: "#menu", label: "Menú" },
  { href: "#eventos", label: "Eventos" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-300 ${
        scrolled
          ? "bg-ink/90 py-2 shadow-[0_3px_0_var(--red)] backdrop-blur-md"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#inicio"
          aria-label="Lord-Chon, ir al inicio"
          className={`shrink-0 transition-[opacity,translate] duration-300 ${
            scrolled ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
          }`}
          tabIndex={scrolled ? undefined : -1}
        >
          <Image
            src="/img/logo.webp"
            alt="Lord-Chon"
            width={1400}
            height={683}
            className={`h-auto transition-[width] duration-300 ${scrolled ? "w-[104px]" : "w-[128px]"}`}
            sizes="140px"
            loading="eager"
          />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden rounded-lg px-3 py-2 font-bold text-cream decoration-gold decoration-[3px] underline-offset-[6px] transition-colors hover:text-gold hover:underline md:inline-block"
            >
              {l.label}
            </a>
          ))}
          <a href="#reservar" className="btn btn-red ml-2 !min-h-[44px] !px-4 !py-2 text-[0.95rem]">
            Cotizar
          </a>
        </nav>
      </div>
    </header>
  );
}
