"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/config";
import { box } from "./Art";

const SECTIONS = [
  { id: "about", label: "About me" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "blogs", label: "Blogs" },
  { id: "contact", label: "Contact me" },
];

const SOCIALS = [
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
];

/* Phone version of the desktop side rail: the pill lists the sections,
   the round button holds contact and social links. */
export default function MobileNav() {
  const [menu, setMenu] = useState<"sections" | "links" | null>(null);
  const [current, setCurrent] = useState("");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const spy = () => {
      let cur = ""; // still on the header
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.45) cur = s.id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) cur = SECTIONS[SECTIONS.length - 1].id;
      setCurrent(cur);
    };
    spy();
    addEventListener("scroll", spy, { passive: true });
    return () => removeEventListener("scroll", spy);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const outside = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", escape);
    return () => {
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", escape);
    };
  }, [menu]);

  const flip = (m: "sections" | "links") => setMenu((cur) => (cur === m ? null : m));

  return (
    <nav className="m-nav" aria-label="Sections" ref={navRef}>
      {menu && (
        <ul className="m-menu" id="m-menu">
          {menu === "sections"
            ? SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={s.id === current ? "on" : ""}
                    onClick={() => {
                      setMenu(null);
                      document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {s.label}
                  </button>
                </li>
              ))
            : SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" onClick={() => setMenu(null)}>
                    {s.label}
                  </a>
                </li>
              ))}
        </ul>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="bg" src="/assets/mobile/nav-bar.svg" alt="" />
      <button
        type="button"
        className="m-pill"
        style={box(95.76, 24.1, 152.88, 38.22)}
        onClick={() => flip("sections")}
        aria-expanded={menu === "sections"}
        aria-controls="m-menu"
        aria-label="Sections menu"
      >
        {SECTIONS.find((s) => s.id === current)?.label ?? "Menu"}
      </button>
      <button
        type="button"
        className="m-link"
        style={box(255.72, 24.1, 38.22, 38.22)}
        onClick={() => flip("links")}
        aria-expanded={menu === "links"}
        aria-controls="m-menu"
        aria-label="Contact and social links"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/mobile/nav-link.svg" alt="" />
      </button>
    </nav>
  );
}
