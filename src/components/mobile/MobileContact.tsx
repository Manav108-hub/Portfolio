"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/config";
import { Art, box, Title } from "./Art";

const LINKS = [
  { icon: "icon-phone.svg", label: "Phone", href: "tel:+917757866041" },
  { icon: "icon-mail.svg", label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { icon: "icon-linkedin.svg", label: "LinkedIn", href: LINKEDIN_URL },
  { icon: "icon-github.svg", label: "GitHub", href: GITHUB_URL },
];

const FIELDS = [
  { n: 1, top: 121.24, height: 23.76 },
  { n: 2, top: 149.62, height: 23.76 },
  { n: 3, top: 178, height: 106.26 },
];

export default function MobileContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const done = () => {
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 3500);
  };
  /* Same behaviour as desktop: fall back to the mail app if sending fails. */
  const openMailApp = () => {
    const subject = encodeURIComponent(`Portfolio Transmission from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    done();
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message || !email) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setName("");
      setEmail("");
      setMessage("");
      done();
    } catch {
      openMailApp();
    }
  };

  const field = (n: number) =>
    n === 1 ? (
      <input type="text" name="name" placeholder="Name" aria-label="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
    ) : n === 2 ? (
      <input type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
    ) : (
      <textarea name="message" placeholder="Your Message _" aria-label="Your message" required value={message} onChange={(e) => setMessage(e.target.value)} />
    );

  return (
    <section className="m-sec" id="contact" style={{ height: box(0, 500).top }} aria-labelledby="m-contact-title">
      <Art src="contact-corner.svg" cx={297.76} cy={380.38} w={51.99} h={51.99} transform="rotate(-90deg)" />
      <Art src="contact-side.svg" cx={34.76} cy={213.65} w={320.31} h={56.18} transform="rotate(-90deg)" />
      <Art src="contact-card.svg" cx={174.9} cy={213.65} w={320.31} h={279.63} transform="rotate(-90deg)" />
      <Art src="contact-tab.svg" cx={280.64} cy={53.86} w={17.28} h={59.09} transform="rotate(-90deg)" />
      <i className="m-ink" style={box(306.96, 59.3, 16.8, 315.15)} aria-hidden="true" />
      <i className="m-ink" style={box(302.5, 48.55, 16.8, 19.07)} data-corner aria-hidden="true" />

      <Title name="contact" width={161} label="Contact me" id="m-contact-title" style={box(30, 2)} />
      <p className="m-drop" style={box(54.2, 86, 150)}>DROP ME A MESSAGE</p>
      <i className="m-dots head" style={box(192, 90, 104, 17)} aria-hidden="true" />

      <form onSubmit={submit}>
        {FIELDS.map(({ n, top, height }) => (
          <div key={n} className="m-field" style={box(54.2, top, 244.2, height)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/assets/mobile/field${n}-top.svg`} alt="" style={{ transform: "scaleY(-1)" }} />
            <div className={n === 3 ? "body area" : "body"}>{field(n)}</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/assets/mobile/field${n}-bottom.svg`} alt="" />
          </div>
        ))}
        <button type="submit" className="m-send" style={box(54.14, 297.95, 244.07, 30.68)} disabled={status === "sending"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/mobile/contact-btn.svg" alt="" />
          <i className="m-dots" aria-hidden="true" />
          <span aria-live="polite">
            {status === "sending" ? "TRANSMITTING..." : status === "sent" ? "TRANSMISSION SENT ✓" : "SEND TRANSMISSION"}
          </span>
          <i className="m-dots" aria-hidden="true" />
        </button>
      </form>

      <Art src="contact-bento-panel.svg" cx={362.33} cy={172.34} w={242} h={66} transform="rotate(-90deg)" />
      {LINKS.map((link, i) => (
        <a
          key={link.label}
          className="m-social"
          style={box(342.67, 81.34 + i * 47.73, 40.46, 40.46)}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={link.label}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/assets/mobile/${link.icon}`} alt="" />
        </a>
      ))}

      <button type="button" className="m-totop" style={box(121, 442, 160)} onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
        BACK TO TOP ↑
      </button>
    </section>
  );
}
