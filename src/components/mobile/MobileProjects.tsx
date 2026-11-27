"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { PROJECTS } from "@/lib/constants/projects";
import { LOGO } from "@/lib/tech-logos";
import { Art, box, Title } from "./Art";

const wrap = (i: number) => (i + PROJECTS.length) % PROJECTS.length;

export default function MobileProjects() {
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const videoRef = useRef<HTMLVideoElement>(null);
  const project = PROJECTS[cur];
  const prev = PROJECTS[wrap(cur - 1)];
  const next = PROJECTS[wrap(cur + 1)];

  const show = (i: number) => {
    setPlaying(false);
    setCur(wrap(i));
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume; // iOS ignores this, muting still works
    video.muted = volume === 0;
  }, [volume, cur]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };
  const seek = (by: number) => {
    const video = videoRef.current;
    if (!video) return;
    const end = Number.isFinite(video.duration) ? video.duration : Infinity;
    video.currentTime = Math.min(end, Math.max(0, video.currentTime + by));
  };

  /* Volume knob: the angle of the finger around its centre, from -135° to 135°. */
  const turn = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let a = (Math.atan2(dx, -dy) * 180) / Math.PI;
    if (Math.abs(a) > 135) a = a > 0 ? 135 : -135;
    setVolume((a + 135) / 270);
  };

  return (
    <section className="m-sec" id="projects" style={{ height: box(0, 400).top }} aria-labelledby="m-projects-title">
      <div className="m-tabs" style={box(26.66, 8, 340, 25.8)}>
        <div className="m-side start">
          <button type="button" className="m-tab round" onClick={() => show(cur - 1)} aria-label="Previous project">&lt;</button>
          <button type="button" className="m-tab" onClick={() => show(cur - 1)}>{prev.label}</button>
        </div>
        <div className="m-current" aria-live="polite">
          <span>{project.label}</span>
        </div>
        <div className="m-side">
          <button type="button" className="m-tab" onClick={() => show(cur + 1)}>{next.label}</button>
          <button type="button" className="m-tab round" onClick={() => show(cur + 1)} aria-label="Next project">&gt;</button>
        </div>
      </div>

      <Art src="projects-panel.svg" cx={196.66} cy={170.1} w={375.99} h={276.31} />

      <div className="m-video" style={box(46, 44.67, 323.33, 184)} onClick={toggle}>
        <video
          key={project.video}
          ref={videoRef}
          src={project.video}
          playsInline
          preload="metadata"
          aria-label={project.title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        {!playing && <i className="m-play" aria-hidden="true" />}
      </div>

      <button
        type="button"
        className="m-knob"
        style={box(27.33, 243.59, 52.18, 52.25)}
        role="slider"
        aria-label="Volume"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(volume * 100)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          turn(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) turn(e);
        }}
        onKeyDown={(e) => {
          const step = e.key === "ArrowUp" || e.key === "ArrowRight" ? 0.1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -0.1 : 0;
          if (!step) return;
          e.preventDefault();
          setVolume((v) => Math.min(1, Math.max(0, v + step)));
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/mobile/projects-knob.svg" alt="" style={{ transform: `rotate(${-135 + volume * 270}deg)` }} />
      </button>

      <ul className="m-tech" style={box(90, 244, 178, 52)}>
        {project.tech.map((k) => (
          <li key={k}>{LOGO[k].n}</li>
        ))}
      </ul>

      <div className="m-ctls" style={box(276.7, 250.67)}>
        <button type="button" onClick={() => seek(-5)} aria-label="Rewind 5 seconds">‹</button>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>{playing ? "❚❚" : "▶"}</button>
        <button type="button" onClick={() => seek(5)} aria-label="Forward 5 seconds">›</button>
      </div>

      <Title name="projects" width={177} label="My projects" id="m-projects-title" style={box(33.33, 322)} />
      {project.website && (
        <a className="m-visit" style={box(266, 336)} href={project.website} target="_blank" rel="noopener noreferrer">
          VISIT SITE ↗
        </a>
      )}
    </section>
  );
}
