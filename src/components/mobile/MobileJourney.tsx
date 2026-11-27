"use client";

import { useEffect, useRef } from "react";
import { box, Title, u } from "./Art";

/* Same milestones as the desktop journey (landing-script.ts). */
const ITEMS = [
  { role: "B.Tech CSE", place: "UPES Dehradun", date: "2022–2026" },
  { role: "Dev Intern", place: "Wildlife Inst.", date: "Jun–Jul 2025" },
  { role: "Freelance Dev", place: "Aurena · Libaas", date: "2026" },
  { role: "Co-Founder", place: "Amaippu", date: "2026–Now" },
  { role: "Consultant", place: "Sewarth Health", date: "2026–Now" },
];

/* Vertical track, in design units: it runs straight beside each card, then
   curves across to the other side of the screen on the way to the next one. */
const GAP = 210, FIRST = 80, RUN = 40, EASE = 65;
const LEFT = 50, RIGHT = 352;
const nodeX = (i: number) => (i % 2 ? RIGHT : LEFT);
const nodeY = (i: number) => FIRST + i * GAP;
const LAST = ITEMS.length - 1;
const END = nodeY(LAST) + RUN;
const HEIGHT = END + 40;

const PATH =
  `M${LEFT} 0L${LEFT} ${nodeY(0) + RUN}` +
  ITEMS.slice(1)
    .map((_, n) => {
      const x0 = nodeX(n), x1 = nodeX(n + 1);
      const y0 = nodeY(n) + RUN, y1 = nodeY(n + 1) - RUN;
      return `C${x0} ${y0 + EASE} ${x1} ${y1 - EASE} ${x1} ${y1}L${x1} ${y1 + 2 * RUN}`;
    })
    .join("");

export default function MobileJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current, path = pathRef.current, ship = shipRef.current;
    if (!track || !path || !ship) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".m-jcard"));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, pos = -1;

    /* Distance along the track at a given height (y only ever increases along it). */
    const total = path.getTotalLength();
    const lengthAt = (y: number) => {
      let lo = 0, hi = total;
      for (let i = 0; i < 20; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      return lo;
    };
    const start = lengthAt(nodeY(0)), end = lengthAt(nodeY(LAST));

    /* The page scrolls natively. Scroll progress maps to distance travelled, so the
       ship keeps an even pace instead of darting across on the curves. */
    const frame = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const unit = r.width / 402;
      if (!unit) return;
      const y = (innerHeight * 0.5 - r.top) / unit;
      const progress = Math.min(1, Math.max(0, (y - nodeY(0)) / (nodeY(LAST) - nodeY(0))));
      const target = start + progress * (end - start);
      pos = pos < 0 || still ? target : pos + (target - pos) * 0.18;

      const p = path.getPointAtLength(pos);
      const back = path.getPointAtLength(Math.max(0, pos - 22));
      const ahead = path.getPointAtLength(Math.min(total, pos + 22));
      const heading = (Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI;
      ship.style.transform = `translate3d(${p.x * unit}px, ${p.y * unit}px, 0) translate(-50%, -50%) rotate(${heading}deg)`;
      ship.style.opacity = "1";

      cards.forEach((card, i) => {
        card.classList.toggle("active", Math.abs(p.y - nodeY(i)) < GAP / 2);
        if (r.top + nodeY(i) * unit < innerHeight * 0.95) card.classList.add("in");
      });

      if (Math.abs(target - pos) > 0.5) raf = requestAnimationFrame(frame);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    /* Shrink any label that is wider than its card (depends on the loaded font). */
    const fitText = () => {
      track.querySelectorAll<HTMLElement>(".m-jcard span, .m-jcard b").forEach((el) => {
        el.style.fontSize = "";
        if (el.scrollWidth > el.clientWidth && el.clientWidth > 0) {
          el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * el.clientWidth) / el.scrollWidth}px`;
        }
      });
    };
    fitText();
    document.fonts.ready.then(fitText);

    const onResize = () => {
      fitText();
      queue();
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", onResize);
    queue();
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="m-sec" id="journey" aria-labelledby="m-journey-title">
      <Title name="journey" width={110} label="Journey" id="m-journey-title" style={{ position: "static", marginLeft: u(29), paddingBottom: u(14) }} />
      <div className="m-jtrack" ref={trackRef} style={{ height: u(HEIGHT) }}>
        <svg viewBox={`0 0 402 ${HEIGHT}`} aria-hidden="true">
          {/* Wide strokes painted over each other leave the pairs of thin guide lines. */}
          <g fill="none" strokeLinejoin="miter">
            <path ref={pathRef} d={PATH} stroke="#1e1e1e" strokeWidth="43" />
            <path d={PATH} stroke="#fff2d0" strokeWidth="41" />
            <path d={PATH} stroke="#1e1e1e" strokeWidth="25" />
            <path d={PATH} stroke="#fff2d0" strokeWidth="23" />
            <path d={PATH} stroke="#9b0000" strokeWidth="4.6" />
          </g>
          {ITEMS.map((_, i) => {
            const x = nodeX(i), y = nodeY(i), s = i % 2 ? -1 : 1;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s} 1)`}>
                <path d="M0 -17 L8 -10 V10 L0 17Z" fill="#9b0000" />
                <circle cx="16" cy="-30" r="2.3" fill="#fff2d0" stroke="#1e1e1e" />
                <circle cx="16" cy="30" r="2.3" fill="#fff2d0" stroke="#1e1e1e" />
              </g>
            );
          })}
          <circle cx={nodeX(LAST)} cy={END} r="8" fill="#9b0000" />
          <circle cx={nodeX(LAST)} cy={END} r="3.5" fill="#fff2d0" />
        </svg>

        <ol>
          {ITEMS.map((item, i) => (
            <li
              key={item.role}
              className={`m-jcard ${i % 2 ? "from-left" : "from-right"}`}
              style={box(i % 2 ? 42 : 110, nodeY(i) - 57.45, 250.02, 114.9)}
            >
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/mobile/journey-card.svg" alt="" style={i % 2 ? { transform: "scaleY(-1)" } : undefined} />
                <b>{item.role}</b>
                <span className="place">{item.place}</span>
                <span className="date">{item.date}</span>
              </div>
            </li>
          ))}
        </ol>

        <div className="m-ship" ref={shipRef}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/falcon.svg?v=2" alt="Millennium Falcon" />
        </div>
      </div>
    </section>
  );
}
