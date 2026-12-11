"use client";

// 21st.dev "Background Gradient Animation" (designali-in).
// https://21st.dev/@designali-in/components/background-gradient-animation
//
// Adaptado para Lord-Chon:
// - Variables CSS en el propio contenedor (el original las escribía en <body>).
// - Sin next-themes ni classnames; keyframes en globals.css.
// - El blob del puntero sigue al cursor sobre toda la sección (el original solo
//   escuchaba el blob, que queda detrás del contenido y casi nunca recibía eventos).
// - El bucle de animación se detiene fuera de pantalla, en táctil y con
//   prefers-reduced-motion.

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  firstColor?: string;
  secondColor?: string;
  thirdColor?: string;
  fourthColor?: string;
  fifthColor?: string;
  pointerColor?: string;
  backgroundStart?: string;
  backgroundEnd?: string;
  size?: string;
  blendingValue?: CSSProperties["mixBlendMode"];
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
};

export function BackgroundGradientAnimation({
  firstColor = "227, 22, 27",
  secondColor = "255, 122, 26",
  thirdColor = "255, 198, 26",
  fourthColor = "143, 12, 17",
  fifthColor = "227, 22, 27",
  pointerColor = "255, 160, 40",
  backgroundStart = "#140a0b",
  backgroundEnd = "#2a1412",
  size = "70%",
  blendingValue = "hard-light",
  interactive = true,
  className,
  children,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const [isSafari, setIsSafari] = useState(false);
  const [paused, setPaused] = useState(false);
  const filterId = `goo-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- detección de navegador solo en cliente
    setIsSafari(/^((?!chrome|android).)*safari/i.test(navigator.userAgent));
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    const blob = pointerRef.current;
    if (!interactive || paused || !el || !blob) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    )
      return;

    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tgX = e.clientX - rect.left;
      tgY = e.clientY - rect.top;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      blob.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`;
      raf = Math.abs(tgX - curX) + Math.abs(tgY - curY) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [interactive, paused]);

  const vars = {
    "--c1": firstColor,
    "--c2": secondColor,
    "--c3": thirdColor,
    "--c4": fourthColor,
    "--c5": fifthColor,
    "--cp": pointerColor,
    "--size": size,
    "--blending-value": blendingValue,
    background: `linear-gradient(40deg, ${backgroundStart}, ${backgroundEnd})`,
  } as CSSProperties;

  return (
    <div ref={containerRef} className={`relative isolate overflow-hidden ${className ?? ""}`} style={vars}>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${paused ? "blobs-paused" : ""}`}
        style={{ filter: isSafari ? "blur(40px)" : `url(#${filterId}) blur(40px)` }}
      >
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
        <div className="blob blob-5" />
        {interactive && <div ref={pointerRef} className="blob-pointer" />}
      </div>
      {children}
    </div>
  );
}
