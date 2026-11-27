"use client";

import { useState } from "react";
import { SKILLS } from "@/lib/constants/skills";
import { LOGO } from "@/lib/tech-logos";
import { Art, box } from "./Art";

export default function MobileSkills() {
  const [open, setOpen] = useState<string | null>(null);

  /* Two identical halves so the marquee loops seamlessly. */
  const chips = [0, 1].flatMap((half) =>
    SKILLS.map((key) => {
      const logo = LOGO[key];
      return (
        <button
          type="button"
          key={`${half}-${key}`}
          className={`m-chip${open === key ? " open" : ""}`}
          onClick={() => setOpen((cur) => (cur === key ? null : key))}
          aria-label={logo.n}
          aria-expanded={open === key}
          aria-hidden={half === 1 || undefined}
          tabIndex={half === 1 ? -1 : 0}
        >
          <i className="cap" />
          <span className="mid">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={logo.p} />
            </svg>
            <b>{logo.n}</b>
          </span>
          <i className="cap end" />
        </button>
      );
    }),
  );

  return (
    <section className="m-sec" id="skills" style={{ height: box(0, 90).top }}>
      <h2 className="sr">Skills</h2>
      <Art src="skills-deco-left.svg" cx={54.89} cy={53.8} w={71.11} h={48.89} />
      <Art src="skills-deco-right.svg" cx={346.89} cy={53.8} w={71.11} h={48.89} transform="scaleX(-1)" />
      <div className="m-bar" style={box(37.33, 36.67, 330, 35.33)}>
        <div className="m-view">
          <div className={`m-track${open ? " paused" : ""}`}>{chips}</div>
        </div>
      </div>
    </section>
  );
}
