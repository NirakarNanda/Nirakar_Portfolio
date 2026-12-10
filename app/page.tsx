"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GameBoy from "@/components/GameBoy";

const PAGES = [
  { id: "hero", label: "Portfolio" },
  { id: "developer", label: "Developer" },
  { id: "journey", label: "Journey" },
  { id: "reading", label: "Reading" },
  { id: "badminton", label: "Badminton" },
  { id: "contact", label: "Contact" },
];

const ROLES = ["Android Developer", "Problem Solver", "Fast Learner", "Designer at Heart", "Jack of All Trades"];
const SKILLS = ["Kotlin", "Jetpack Compose", "Firebase", "Python", "MERN", "AWS", "Figma", "GitHub"];

const MILESTONES = [
  { tag: "ROOTS", title: "Botany & Greenery", text: "Plants first — curiosity about how living systems grow and adapt." },
  { tag: "SHIFT", title: "Greenery → Keyboard", text: "From leaves to logic. A full pivot into computer science." },
  { tag: "BUILD", title: "Android Development", text: "Kotlin, Compose and Firebase — apps people actually hold." },
  { tag: "POC 01", title: "PearlSmile Dental", text: "Clinic software with real appointments, revenue and an offline desktop shell." },
  { tag: "POC 02", title: "MoveWell Physio", text: "Physiotherapy studio system — patients, bookings, reminders." },
  { tag: "AI", title: "NewsGarden", text: "AI newspaper with a human approval gate. No auto-publish, ever." },
  { tag: "PLAY", title: "Dynamic Island", text: "A Windows desktop island — music, system, weather and an AI module." },
  { tag: "NOW", title: "Android Developer · Accenture", text: "Bhubaneswar. Adaptability is the job — and the story." },
];

const APP_CARDS = [
  { icon: "🔔", label: "Build passed", className: "left-[2%] top-[6%]", bg: "bg-teal text-paper" },
  { icon: "📈", label: "+24% growth", className: "right-[0%] top-[10%]", bg: "bg-paper text-ink" },
  { icon: "💬", label: "New review", className: "right-[4%] top-[34%]", bg: "bg-ember text-paper" },
  { icon: "📊", label: "Analytics", className: "left-[0%] top-[38%]", bg: "bg-paper text-ink" },
  { icon: "⭐", label: "4.9 rating", className: "left-[6%] top-[62%]", bg: "bg-tan text-ink" },
  { icon: "🚀", label: "Shipped!", className: "right-[2%] top-[64%]", bg: "bg-ink text-paper" },
];

function PosterImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      className={`h-auto w-full select-none rounded-[4px] border-[3px] border-ink bg-paper object-contain shadow-poster ${className}`}
      draggable={false}
    />
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-reveal], .hero-letter, .app-card, .journey-node", { opacity: 1, y: 0, scale: 1 });
        return;
      }

      // Hero: dot field expands, letters assemble
      gsap.fromTo(
        ".halftone",
        { scale: 0.25, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-letter",
        { y: 90, opacity: 0, rotate: () => gsap.utils.random(-9, 9) },
        { y: 0, opacity: 1, rotate: 0, duration: 0.85, stagger: 0.055, delay: 0.35, ease: "back.out(1.7)" },
      );
      gsap.fromTo(
        ".hero-character",
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.7, ease: "power3.out" },
      );
      gsap.to(".hero-character", {
        y: -10,
        duration: 2.6,
        delay: 1.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Generic reveals, page by page
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          },
        );
      });

      // App cards pop out of the phone, then float forever
      gsap.fromTo(
        ".app-card",
        { scale: 0, opacity: 0, y: 30 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.13,
          ease: "back.out(2.4)",
          scrollTrigger: { trigger: "#developer", start: "top 55%" },
          onComplete: () => {
            gsap.utils.toArray<HTMLElement>(".app-card").forEach((card, i) => {
              gsap.to(card, {
                y: i % 2 ? 10 : -12,
                rotate: i % 2 ? 2.5 : -2.5,
                duration: 1.8 + i * 0.22,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
              });
            });
          },
        },
      );

      // Journey roadmap draws itself as you scroll the page
      const path = document.querySelector<SVGPathElement>(".journey-path");
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: "#journey", start: "top 75%", end: "bottom 45%", scrub: 0.6 },
        });
      }
      gsap.fromTo(
        ".journey-node",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "back.out(2.2)",
          scrollTrigger: { trigger: "#journey", start: "top 60%" },
        },
      );

      // Reading leaves drift
      gsap.utils.toArray<HTMLElement>(".leaf").forEach((leaf, i) => {
        gsap.to(leaf, {
          y: -16 - i * 4,
          rotate: i % 2 ? 14 : -14,
          duration: 2.4 + i * 0.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });

      // Badminton speed lines streak
      gsap.fromTo(
        ".speed-line",
        { x: -90, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: "#badminton", start: "top 55%" },
        },
      );
      gsap.to(".speed-line", {
        x: 18,
        duration: 1.1,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: 0.12,
      });

      // Progress dots track the current page
      PAGES.forEach((page, i) => {
        ScrollTrigger.create({
          trigger: `#${page.id}`,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="relative">
      {/* Floating pill navbar */}
      <nav
        aria-label="Portfolio pages"
        className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border-[3px] border-ink bg-paper/90 px-2 py-1.5 shadow-posterSm backdrop-blur"
      >
        <span aria-hidden className="mr-1 hidden h-6 w-6 rounded-full border-2 border-ink bg-[conic-gradient(#369C87_0_50%,#ED5220_50%_100%)] sm:block" />
        {PAGES.map((page, i) => (
          <a
            key={page.id}
            href={`#${page.id}`}
            aria-current={active === i ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition sm:px-3.5 sm:text-xs ${
              active === i ? "bg-ink text-paper" : "text-ink hover:bg-tan"
            }`}
          >
            {page.label}
          </a>
        ))}
      </nav>

      {/* Progress indicator */}
      <div className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-2.5 md:flex" aria-hidden>
        {PAGES.map((page, i) => (
          <span
            key={page.id}
            className={`block rounded-full border-2 border-ink transition-all duration-300 ${
              active === i ? "h-7 w-3 bg-ember" : "h-3 w-3 bg-paper"
            }`}
          />
        ))}
        <span className="mt-1 font-mono text-[10px] font-bold">
          {String(active + 1).padStart(2, "0")}/06
        </span>
      </div>

      {/* 1 — PORTFOLIO HERO */}
      <section id="hero" className="grain relative flex min-h-[100svh] snap-start items-center overflow-hidden bg-paper px-5 pb-16 pt-24 sm:px-10">
        <div aria-hidden className="halftone absolute inset-x-0 top-0 h-[62%] opacity-70" />
        <div aria-hidden className="absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-teal" />
        <div aria-hidden className="absolute -right-16 top-24 h-52 w-52 rounded-full bg-ember" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p data-reveal className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-teal-deep">
              Dot to complete me · crafted by hand
            </p>
            <h1 aria-label="Portfolio" className="mt-3 font-display leading-[0.88] tracking-tight">
              {"PORTFOLIO".split("").map((letter, i) => (
                <span
                  key={i}
                  aria-hidden
                  className={`hero-letter inline-block text-[clamp(3rem,11vw,8.5rem)] ${
                    i % 3 === 1 ? "text-teal" : i % 3 === 2 ? "text-ember" : "text-ink"
                  }`}
                >
                  {letter}
                </span>
              ))}
            </h1>
            <p data-reveal className="mt-5 font-display text-2xl sm:text-3xl">
              Nirakar Nanda — <span className="text-ember">Developer</span>
            </p>
            <p data-reveal className="mt-2 max-w-xl text-base leading-relaxed sm:text-lg">
              Android Developer at Accenture, Bhubaneswar. From the greenery of
              plants to keyboard clicks — adaptability is the whole story.
            </p>
            <div data-reveal className="mt-7 flex flex-wrap gap-3">
              <a href="#developer" className="rounded-full border-[3px] border-ink bg-ember px-6 py-3 font-display text-sm text-paper shadow-posterSm transition hover:-translate-y-0.5">
                START SCROLLING ↓
              </a>
              <a href="#contact" className="rounded-full border-[3px] border-ink bg-paper px-6 py-3 font-display text-sm shadow-posterSm transition hover:-translate-y-0.5">
                SKIP TO GAMEBOY
              </a>
            </div>
          </div>
          <div className="hero-character mx-auto w-[min(72vw,360px)] lg:w-full lg:max-w-[400px]">
            <PosterImage
              src="/character/hero-sitting.webp"
              alt="Illustrated character sitting on a geometric block, wearing glasses, a white henley and a coffee watch"
              width={535}
              height={1120}
              priority
            />
          </div>
        </div>
        <p aria-hidden className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 animate-bounce font-mono text-xs font-bold tracking-[0.3em]">
          SCROLL · PAGE 01
        </p>
      </section>

      {/* 2 — DEVELOPER */}
      <section id="developer" className="grain relative flex min-h-[100svh] snap-start items-center overflow-hidden bg-teal px-5 py-24 text-paper sm:px-10">
        <div aria-hidden className="absolute -right-28 -top-28 h-96 w-96 rounded-full border-[3px] border-ink bg-ember" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="relative mx-auto w-[min(76vw,380px)]">
            <PosterImage
              src="/character/developer-phone.webp"
              alt="Illustrated character looking at a phone with app cards popping out of the screen"
              width={495}
              height={1120}
            />
            {APP_CARDS.map((card) => (
              <span
                key={card.label}
                className={`app-card absolute ${card.className} ${card.bg} flex items-center gap-1.5 rounded-xl border-2 border-ink px-2.5 py-1.5 font-mono text-[11px] font-bold shadow-posterSm`}
              >
                <span aria-hidden>{card.icon}</span> {card.label}
              </span>
            ))}
          </div>
          <div>
            <p data-reveal className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-tan">
              Page 02 · every pixel alive
            </p>
            <h2 data-reveal className="mt-3 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.9] text-ember drop-shadow-[4px_4px_0_#14110F]">
              DEVELOPER
            </h2>
            <p data-reveal className="mt-4 font-display text-xl sm:text-2xl" aria-live="polite">
              {ROLES[roleIndex]}
              <span className="blink text-ember">_</span>
            </p>
            <p data-reveal className="mt-3 max-w-lg leading-relaxed text-paper/95">
              I build Android apps and full-stack side projects end to end —
              design, code, ship, learn, repeat. Watch the app pop out of the
              phone: that&apos;s the feeling I chase in every screen.
            </p>
            <ul data-reveal className="mt-6 flex flex-wrap gap-2" aria-label="Skills">
              {SKILLS.map((skill) => (
                <li key={skill} className="rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 font-mono text-xs font-bold text-ink shadow-posterSm">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 — JOURNEY (no character image) */}
      <section id="journey" className="grain relative flex min-h-[100svh] snap-start items-center overflow-hidden bg-ember px-5 py-24 text-paper sm:px-10">
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p data-reveal className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-tan">
                Page 03 · the journey so far
              </p>
              <h2 data-reveal className="mt-2 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.9] text-teal drop-shadow-[4px_4px_0_#14110F]">
                JOURNEY
              </h2>
            </div>
            <p data-reveal className="max-w-sm text-sm leading-relaxed text-paper/95">
              Not a straight line — a roadmap. Every node is a level where
              adaptability did the heavy lifting.
            </p>
          </div>

          <div className="relative mt-8">
            <svg
              aria-hidden
              viewBox="0 0 1000 420"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            >
              <path
                className="journey-path"
                d="M40 60 C 220 10, 300 130, 480 90 S 760 30, 950 90 M950 90 C 800 160, 700 150, 520 210 S 220 250, 60 300 M60 300 C 260 370, 520 330, 950 380"
                fill="none"
                stroke="#F4ECE0"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="1 14"
              />
            </svg>
            <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MILESTONES.map((m, i) => (
                <li
                  key={m.title}
                  data-reveal
                  className={`rounded-2xl border-[3px] border-ink p-4 text-ink shadow-posterSm ${
                    i % 3 === 0 ? "bg-paper" : i % 3 === 1 ? "bg-tan" : "bg-[#BFE3D8]"
                  } ${i % 2 ? "lg:translate-y-5" : ""}`}
                >
                  <span className="journey-node inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-ember font-mono text-xs font-black text-paper">
                    {i + 1}
                  </span>
                  <p className="mt-2 font-mono text-[10px] font-bold tracking-[0.25em] text-teal-deep">{m.tag}</p>
                  <h3 className="mt-1 font-display text-base leading-tight">{m.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-snug text-ink/80">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4 — READING */}
      <section id="reading" className="grain relative flex min-h-[100svh] snap-start items-center overflow-hidden bg-teal px-5 py-24 text-paper sm:px-10">
        <span aria-hidden className="leaf absolute left-[6%] top-[16%] text-4xl">🍃</span>
        <span aria-hidden className="leaf absolute right-[10%] top-[22%] text-3xl">🌿</span>
        <span aria-hidden className="leaf absolute bottom-[18%] left-[12%] text-3xl">🍂</span>
        <span aria-hidden className="leaf absolute bottom-[26%] right-[6%] text-4xl">🌱</span>
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p data-reveal className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-tan">
              Page 04 · the reading corner
            </p>
            <h2 data-reveal className="mt-3 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.9] text-ember drop-shadow-[4px_4px_0_#14110F]">
              READING
            </h2>
            <p data-reveal className="mt-4 font-display text-xl sm:text-2xl">
              “From Leaves to Logic”
            </p>
            <p data-reveal className="mt-3 max-w-lg leading-relaxed text-paper/95">
              Books, manga, poems and short essays. Coffee in one hand,
              fragrance notes in the other. The quiet chapters are where the
              next idea usually hides — sometimes literally over my face.
            </p>
            <ul data-reveal className="mt-6 flex flex-wrap gap-2" aria-label="Interests">
              {["Books", "Manga", "Poems", "Essays", "Coffee", "Fragrance", "Art", "PC Games"].map((item) => (
                <li key={item} className="rounded-full border-2 border-ink bg-blush px-3.5 py-1.5 font-mono text-xs font-bold text-ink shadow-posterSm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="mx-auto w-[min(80vw,420px)]">
            <PosterImage
              src="/character/reading-lying.webp"
              alt="Illustrated character lying back with a pink book titled From Leaves to Logic covering his face, hands folded"
              width={610}
              height={1120}
            />
          </div>
        </div>
      </section>

      {/* 5 — BADMINTON */}
      <section id="badminton" className="grain relative flex min-h-[100svh] snap-start items-center overflow-hidden bg-ember px-5 py-24 text-paper sm:px-10">
        <div aria-hidden className="absolute left-0 top-1/4 space-y-4">
          {[150, 220, 110, 190, 140].map((w, i) => (
            <span key={i} className="speed-line block h-2 rounded-full bg-teal" style={{ width: w }} />
          ))}
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div data-reveal className="order-2 mx-auto w-[min(76vw,380px)] lg:order-1">
            <PosterImage
              src="/character/badminton.webp"
              alt="Illustrated character in a white Yonex jacket and shorts with a tour kitbag, holding a Li-Ning racket down low, wearing white and red Li-Ning shoes"
              width={580}
              height={1120}
            />
          </div>
          <div className="order-1 lg:order-2">
            <p data-reveal className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-tan">
              Page 05 · off the field, on the court
            </p>
            <h2 data-reveal className="mt-3 font-display text-[clamp(2.6rem,7.5vw,5.6rem)] leading-[0.9] text-teal drop-shadow-[4px_4px_0_#14110F]">
              BADMINTON
            </h2>
            <p data-reveal className="mt-4 max-w-lg leading-relaxed text-paper/95">
              Sportiness is not a hobby line on a resume — it&apos;s how I
              reset. Fast feet, faster decisions, and the same adaptability
              from the court shows up in code reviews.
            </p>
            <ul data-reveal className="mt-6 space-y-2.5 font-mono text-sm font-bold">
              <li>🏸 Li-Ning racket, held low &amp; relaxed</li>
              <li>👟 White-red Li-Ning shoes</li>
              <li>🎒 Tour kitbag always packed</li>
              <li>⌚ Coromandel Kaappi on the wrist, off court</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6 — CONTACT (no character image) */}
      <section id="contact" className="grain relative flex min-h-[100svh] snap-start flex-col overflow-hidden bg-teal px-5 pb-8 pt-24 text-paper sm:px-10">
        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p data-reveal className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-tan">
              Page 06 · final level
            </p>
            <h2 data-reveal className="mt-3 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.9] text-ember drop-shadow-[4px_4px_0_#14110F]">
              CONTACT
            </h2>
            <p data-reveal className="mx-auto mt-4 max-w-md leading-relaxed text-paper/95 lg:mx-0">
              The console is asleep. Plug the cable, press A for GitHub, B for
              the next message. That&apos;s the whole contact form — a game
              you actually want to finish.
            </p>
            <p data-reveal className="mt-5 font-mono text-sm font-bold">
              <a href="https://github.com/NirakarNanda" target="_blank" rel="noreferrer" className="underline decoration-ember decoration-4 underline-offset-4 hover:text-tan">
                github.com/NirakarNanda ↗
              </a>
            </p>
          </div>
          <div data-reveal className="flex justify-center">
            <GameBoy />
          </div>
        </div>
        <footer className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-2 border-t-[3px] border-ink pt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-paper/90">
          <span>© {new Date().getFullYear()} · Developer</span>
          <span>From leaves to logic</span>
          <span>Bauhaus edition · Next.js + GSAP</span>
        </footer>
      </section>
    </main>
  );
}
