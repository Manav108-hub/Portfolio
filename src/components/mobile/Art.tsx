/* The mobile design is a 402px wide frame. Every measurement is expressed in those
   design units and scaled through the --u custom property (see mobile.css). */
import type { CSSProperties } from "react";

export const u = (n: number) => `calc(var(--u) * ${n})`;

export const box = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  left: u(left),
  top: u(top),
  width: width === undefined ? undefined : u(width),
  height: height === undefined ? undefined : u(height),
});

/** Section heading, using the same lettering as the desktop titles. */
export function Title({ name, width, label, id, style }: { name: string; width: number; label: string; id: string; style?: CSSProperties }) {
  return (
    <h2 className="m-title" id={id} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/assets/mobile/title-${name}.svg`} alt={label} style={{ width: u(width) }} />
    </h2>
  );
}

type ArtProps = {
  src: string;
  /** Centre of the layer, as placed in Figma. */
  cx: number;
  cy: number;
  /** Size of the asset before any transform. */
  w: number;
  h: number;
  transform?: string;
  className?: string;
};

/** A decorative design asset, positioned by its centre. */
export function Art({ src, cx, cy, w, h, transform = "", className = "" }: ArtProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`m-art ${className}`}
      src={`/assets/mobile/${src}`}
      alt=""
      aria-hidden="true"
      style={{ ...box(cx - w / 2, cy - h / 2, w, h), transform: transform || undefined }}
    />
  );
}
