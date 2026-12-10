# Nirakar Portfolio

Page-by-page portfolio like a reel: 6 full-screen pages with scroll-snap and GSAP ScrollTrigger animation.

Built with **Next.js (App Router, TypeScript) + Tailwind CSS + GSAP**.

## Run on Windows (PowerShell)

```powershell
cd C:\path\to\NirakarPortfolio
npm install
npm run dev
```

Then open http://localhost:3000

## Pages

1. **PORTFOLIO** — halftone dot intro, sitting character
2. **DEVELOPER** — phone character, app UI popping out of the screen
3. **JOURNEY** — dotted roadmap that draws on scroll (no character image)
4. **READING** — lying pose, pink book *From Leaves to Logic*
5. **BADMINTON** — Yonex jacket/kitbag, Li-Ning racket and shoes
6. **CONTACT** — GameBoy console only (no character image); plug the cable to power it on, A = GitHub, B = next message

## Notes

- Character poses in `public/character/` are crops from the locked character sheet. They are paper-background poster rectangles, not transparent cutouts, so they are presented as framed posters.
- `public/storyboard.webp` and `public/character-sheet.webp` are design references.
- The contact email `hello@example.com` is a placeholder — replace it in `components/GameBoy.tsx` with a real address.
- Reduced-motion preferences disable the heavy animation and scroll-snap.
