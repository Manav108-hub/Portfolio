"use client";

import { useState } from "react";
import { POSTS } from "@/lib/constants/blogs";
import { Art, box } from "./Art";

const TRACK = 227.66, THUMB = 46.13;

export default function MobileBlogs() {
  const [active, setActive] = useState(0);
  const step = (by: number) => setActive((i) => (i + by + POSTS.length) % POSTS.length);
  const thumbTop = 424 + (POSTS.length > 1 ? ((TRACK - THUMB - 3) * active) / (POSTS.length - 1) : 0);

  return (
    <section className="m-sec" id="blogs" style={{ height: box(0, 790).top }} aria-labelledby="m-blogs-title">
      <Art src="vinyl-ring.svg" cx={201} cy={174.6} w={350.17} h={350.45} className="m-spin" />
      <Art src="vinyl-disc.svg" cx={201} cy={174.59} w={326.22} h={326.22} />
      <h2 className="m-vinyl-title" style={box(53.7, 152, 75, 44)}>
        <svg viewBox="0 0 75 44" aria-hidden="true">
          <text y="43.5" textLength="75" lengthAdjust="spacingAndGlyphs">BLOGS</text>
        </svg>
        <span className="sr" id="m-blogs-title">Blogs</span>
      </h2>

      <Art src="blog-panel.svg" cx={201.11} cy={535.05} w={437.7} h={309.01} transform="rotate(90deg)" />
      <Art src="blog-arrows.svg" cx={201.61} cy={370.7} w={69.59} h={280.24} transform="rotate(90deg)" />

      <button type="button" className="m-arrow" style={box(48, 352, 82, 48)} onClick={() => step(-1)} aria-label="Previous post">←</button>
      <button type="button" className="m-arrow end" style={box(272, 352, 82, 48)} onClick={() => step(1)} aria-label="Next post">→</button>

      <i className="m-dots" style={box(65, 424, 31, 150)} aria-hidden="true" />

      <ol className="m-posts" style={box(112.7, 422.7, 217.34, 300)}>
        {POSTS.map((post, i) => (
          <li key={post.title} className={i === active ? "active" : ""}>
            {/* First tap selects the post, a second tap opens it. */}
            <a
              href={post.href || `#post-${i + 1}`}
              target={post.href ? "_blank" : undefined}
              rel={post.href ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (i !== active || !post.href) e.preventDefault();
                setActive(i);
              }}
            >
              <span className="num">{i + 1}</span>
              <span className="name">{post.title}</span>
              <span className="meta">
                <time dateTime="2026-01-01">{post.date || "01 Jan 2026"}</time>
                <span>{post.tag}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      <i className="m-scroll" style={box(337.62, 422.69, 5.46, TRACK)} aria-hidden="true" />
      <i className="m-thumb" style={box(335.64, thumbTop, 8.93, THUMB)} aria-hidden="true" />
    </section>
  );
}
