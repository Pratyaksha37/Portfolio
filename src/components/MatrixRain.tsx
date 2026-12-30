"use client";

import { useEffect, useRef } from "react";

type MatrixRainProps = {
  /** Glyph color (any CSS color). Defaults to the site's --fg text color. */
  color?: string;
  /** Glyph size in CSS pixels; also the column width. */
  fontSize?: number;
  /** Target frames per second for the rain. */
  fps?: number;
  /** 0–1: how quickly trails fade (higher = shorter trails). */
  fade?: number;
  /** Overall opacity of the canvas. */
  opacity?: number;
  className?: string;
};

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}[]=+*";

export default function MatrixRain({
  color,
  fontSize = 16,
  fps = 24,
  fade = 0.08,
  opacity = 0.85,
  className = "",
}: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Same green as the terminal text; follows `theme <name>` changes.
    const readFg = () =>
      color ??
      (getComputedStyle(document.documentElement)
        .getPropertyValue("--fg")
        .trim() ||
        "#00ff66");
    let glyphColor = readFg();
    const themeObserver = new MutationObserver(() => {
      glyphColor = readFg();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let raf = 0;
    let last = 0;
    const interval = 1000 / fps;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";
      const columns = Math.ceil(width / fontSize);
      const rows = Math.ceil(height / fontSize);
      // Keep existing columns, start new ones at random heights.
      drops = Array.from(
        { length: columns },
        (_, i) => drops[i] ?? Math.floor(Math.random() * -rows)
      );
    };

    const draw = () => {
      // Fade existing glyphs toward transparent so the panel behind shows through.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0, 0, 0, ${fade})`;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";

      const rows = height / fontSize;
      for (let i = 0; i < drops.length; i++) {
        const y = drops[i];
        if (y >= 0) {
          const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          // Bright head, regular body.
          ctx.fillStyle = Math.random() > 0.975 ? "#ffffff" : glyphColor;
          ctx.fillText(ch, i * fontSize, y * fontSize);
        }
        if (y > rows && Math.random() > 0.975) {
          drops[i] = Math.floor(Math.random() * -20);
        } else {
          drops[i] = y + 1;
        }
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < interval) return;
      last = t;
      draw();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reduceMotion) {
      // Draw a static frame instead of animating.
      for (let k = 0; k < 40; k++) draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduceMotion) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [color, fontSize, fps, fade]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
}
