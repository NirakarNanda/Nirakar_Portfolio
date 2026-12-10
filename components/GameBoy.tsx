"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const MESSAGES = [
  "PRESS A — GITHUB",
  "PRESS B — SAY HELLO",
  "PLAYER 1 READY",
  "LET'S BUILD SOMETHING",
];

function PixelHeart({ className = "" }: { className?: string }) {
  const rows = [
    "01100110",
    "11111111",
    "11111111",
    "11111111",
    "01111110",
    "00111100",
    "00011000",
  ];
  return (
    <svg
      viewBox="0 0 8 7"
      className={`pixel-heart ${className}`}
      role="img"
      aria-label="Pixel heart"
    >
      {rows.flatMap((row, y) =>
        row.split("").map((cell, x) =>
          cell === "1" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#ED5220" />
          ) : null,
        ),
      )}
    </svg>
  );
}

export default function GameBoy() {
  const [plugged, setPlugged] = useState(false);
  const [booted, setBooted] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [pressed, setPressed] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!plugged) {
      setBooted(false);
      return;
    }
    const t = setTimeout(() => setBooted(true), 1100);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gb-screen-glow",
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: "power2.out" },
      );
      gsap.fromTo(
        ".gb-heart",
        { scale: 0, rotate: -12 },
        { scale: 1, rotate: 0, duration: 0.8, delay: 1.05, ease: "back.out(2.2)" },
      );
      gsap.to(".gb-heart", {
        scale: 1.12,
        duration: 0.55,
        delay: 1.9,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, rootRef);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [plugged]);

  const press = (key: string) => {
    setPressed(key);
    setTimeout(() => setPressed(null), 160);
    if (!booted) return;
    if (key === "A") {
      window.open("https://github.com/NirakarNanda", "_blank", "noopener,noreferrer");
    } else if (key === "B") {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    } else {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }
  };

  const btn =
    "flex items-center justify-center rounded-full border-2 border-ink font-display text-paper shadow-posterSm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus:outline-none focus-visible:ring-4 focus-visible:ring-teal";

  return (
    <div ref={rootRef} className="relative flex flex-col items-center">
      {/* Console body */}
      <div className="relative w-[min(78vw,340px)] rounded-[28px] rounded-br-[64px] border-[3px] border-ink bg-[#D8D2C4] p-5 pb-7 shadow-poster">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.25em] text-ink/70">
          <span>NIRO-BOY</span>
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden
              className={`inline-block h-2.5 w-2.5 rounded-full border border-ink ${
                plugged ? "bg-ember" : "bg-ink/25"
              }`}
            />
            {plugged ? "ON" : "OFF"}
          </span>
        </div>

        {/* Screen */}
        <div className="rounded-2xl rounded-br-[36px] border-[3px] border-ink bg-[#4A4A52] p-3">
          <div
            className={`gb-screen-glow relative flex aspect-[10/9] flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-ink px-3 text-center font-mono transition-colors duration-500 ${
              plugged ? "bg-[#BFE3D8]" : "bg-[#20241F]"
            }`}
            aria-live="polite"
          >
            {!plugged && (
              <p className="text-xs font-bold tracking-widest text-paper/50">
                PLUG THE CABLE
                <span className="blink">_</span>
              </p>
            )}
            {plugged && !booted && (
              <div className="space-y-1 text-left text-[11px] font-bold leading-relaxed text-ink">
                <p>&gt; POWER ON…</p>
                <p>&gt; LOADING PLAYER 1…</p>
                <p>
                  &gt; FROM LEAVES TO LOGIC<span className="blink">_</span>
                </p>
              </div>
            )}
            {booted && (
              <>
                <PixelHeart className="gb-heart mb-2 w-16" />
                <p className="text-sm font-black tracking-widest text-ink">LET&apos;S CONNECT</p>
                <p className="mt-1 text-[11px] font-bold text-ink/80">{MESSAGES[msgIndex]}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-2 text-[11px] font-bold">
                  <a
                    href="https://github.com/NirakarNanda"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-ink transition hover:bg-tan focus:outline-none focus-visible:ring-4 focus-visible:ring-ember"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="mailto:hello@example.com"
                    className="rounded-full border-2 border-ink bg-ember px-3 py-1 text-paper transition hover:bg-ink focus:outline-none focus-visible:ring-4 focus-visible:ring-teal"
                    title="Placeholder email — replace with your real address"
                  >
                    hello@example.com
                  </a>
                </div>
                <p className="mt-2 text-[9px] text-ink/60">email is a placeholder — swap in yours</p>
              </>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-start justify-between px-1">
          <div className="relative h-24 w-24" role="group" aria-label="Directional pad">
            <button
              type="button"
              aria-label="D-pad up"
              onClick={() => press("up")}
              className={`absolute left-1/2 top-0 h-9 w-9 -translate-x-1/2 rounded-md border-2 border-ink bg-ink text-paper transition active:scale-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal ${pressed === "up" ? "scale-90" : ""}`}
            >
              ▲
            </button>
            <button
              type="button"
              aria-label="D-pad left"
              onClick={() => press("left")}
              className={`absolute left-0 top-1/2 h-9 w-9 -translate-y-1/2 rounded-md border-2 border-ink bg-ink text-paper transition active:scale-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal ${pressed === "left" ? "scale-90" : ""}`}
            >
              ◀
            </button>
            <span aria-hidden className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 bg-ink" />
            <button
              type="button"
              aria-label="D-pad right"
              onClick={() => press("right")}
              className={`absolute right-0 top-1/2 h-9 w-9 -translate-y-1/2 rounded-md border-2 border-ink bg-ink text-paper transition active:scale-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal ${pressed === "right" ? "scale-90" : ""}`}
            >
              ▶
            </button>
            <button
              type="button"
              aria-label="D-pad down"
              onClick={() => press("down")}
              className={`absolute bottom-0 left-1/2 h-9 w-9 -translate-x-1/2 rounded-md border-2 border-ink bg-ink text-paper transition active:scale-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal ${pressed === "down" ? "scale-90" : ""}`}
            >
              ▼
            </button>
          </div>

          <div className="mt-4 flex -rotate-12 gap-3" role="group" aria-label="Action buttons">
            <div className="text-center">
              <button
                type="button"
                aria-label="B button — next message"
                onClick={() => press("B")}
                className={`${btn} h-12 w-12 bg-teal text-base ${pressed === "B" ? "scale-90" : ""}`}
              >
                B
              </button>
              <span className="mt-1 block font-mono text-[10px] font-bold">NEXT</span>
            </div>
            <div className="text-center">
              <button
                type="button"
                aria-label="A button — open GitHub"
                onClick={() => press("A")}
                className={`${btn} h-12 w-12 bg-ember text-base ${pressed === "A" ? "scale-90" : ""}`}
              >
                A
              </button>
              <span className="mt-1 block font-mono text-[10px] font-bold">GITHUB</span>
            </div>
          </div>
        </div>

        <div aria-hidden className="mt-5 flex justify-end gap-1.5 pr-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="h-1 w-8 -rotate-12 rounded bg-ink/50" />
          ))}
        </div>
      </div>

      {/* Cable + plug */}
      <svg width="120" height="86" viewBox="0 0 120 86" aria-hidden className="-mt-1">
        <path
          d={plugged ? "M60 0 C 60 34, 60 44, 60 66" : "M60 0 C 86 26, 96 40, 88 66"}
          fill="none"
          stroke="#14110F"
          strokeWidth="5"
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <button
        type="button"
        onClick={() => setPlugged((p) => !p)}
        aria-pressed={plugged}
        aria-label={plugged ? "Unplug the GameBoy cable" : "Plug in the GameBoy cable to power on"}
        className={`-mt-3 rounded-full border-[3px] border-ink px-6 py-2.5 font-display text-sm tracking-wide shadow-posterSm transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal ${
          plugged ? "bg-ink text-paper" : "bg-ember text-paper"
        }`}
      >
        {plugged ? "⏏ UNPLUG" : "🔌 PLUG IN & PLAY"}
      </button>
    </div>
  );
}
