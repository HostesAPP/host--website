"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

const RED = "#bc1c2c";
const GREEN = "#185638";
const GOLD = "#c99b3c";

/** True from 1 December to 6 January. Checked after mount to avoid hydration mismatches. */
export function useFestive(force?: boolean) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const d = new Date();
    setOn(
      force ??
        (d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6)),
    );
  }, [force]);
  return on;
}

const css = `
.xm{position:absolute;z-index:20;inset:0;overflow:hidden;pointer-events:none;container-type:size}
.xm>*{position:absolute}
.xm-garland{top:0;left:0;right:0;height:34px;background:
  radial-gradient(circle at 50% 70%,#ffd25f 0 4px,#ffbe3c55 5px 11px,#0000 12px) 0 0/40px 34px,
  repeating-linear-gradient(55deg,#0000 0 3px,${GREEN} 3px 7px) top/100% 18px no-repeat,
  repeating-linear-gradient(-55deg,#0000 0 3px,#236940 3px 7px) top/100% 18px no-repeat}
.xm-bauble{top:0;width:1px;background:#a08250}
.xm-bauble::after{content:"";position:absolute;top:100%;left:50%;translate:-50%;width:var(--s);height:var(--s);border-radius:50%;
  background:radial-gradient(circle at 32% 30%,#fff9 0 8%,#0000 10%),var(--c)}
.xm-flake{top:-10px;border-radius:50%;background:#b0c8e6;animation:xm-fall linear infinite}
@keyframes xm-fall{to{transform:translateY(105cqh)}}
.xm-ground{left:0;right:0;bottom:0;width:100%;height:60px}
.xm-tree{bottom:20px}
@media (max-width:900px){.xm-bauble,.xm-tree{display:none}}
@media (prefers-reduced-motion:reduce){.xm-flake{display:none}}
`;

const baubles = [
  ["5%", 190, 44, RED],
  ["11%", 110, 30, GOLD],
  ["17%", 270, 24, GREEN],
  ["83%", 260, 24, GOLD],
  ["89%", 115, 32, RED],
  ["95%", 200, 46, GREEN],
] as const;

function Tree({ style }: { style: CSSProperties }) {
  return (
    <svg className="xm-tree" style={style} viewBox="0 0 60 80" width="70">
      <path fill={GREEN} d="M30 8 46 36H14ZM30 24 52 56H8ZM30 42 58 78H2Z" />
      <path fill={GOLD} d="m30 0 3 6 6 1-5 4 2 6-6-3-6 3 2-6-5-4 6-1Z" />
    </svg>
  );
}

type Props = { force?: boolean; variant?: "playful" | "premium" };

/** Overlay for the hero. The parent needs position: relative. */
export default function ChristmasDecor({ force, variant = "playful" }: Props) {
  if (!useFestive(force)) return null;
  return (
    <div className="xm" aria-hidden="true">
      <style>{css}</style>
      {createPortal(
        <div
          className="xm"
          aria-hidden="true"
          style={{ bottom: "auto", height: 320, zIndex: 60 }}
        >
          <div className="xm-garland" />
          {baubles.map(([left, height, size, color]) => (
            <span
              key={left}
              className="xm-bauble"
              style={
                {
                  left,
                  height,
                  "--s": `${size}px`,
                  "--c": color,
                } as CSSProperties
              }
            />
          ))}
        </div>,
        document.body,
      )}
      {Array.from({ length: 45 }, (_, i) => (
        <span
          key={i}
          className="xm-flake"
          style={{
            left: `${(i * 37) % 100}%`,
            width: 3 + (i % 4),
            height: 3 + (i % 4),
            animationDuration: `${9 + (i % 7)}s`,
            animationDelay: `-${(i * 1.7) % 15}s`,
          }}
        />
      ))}
      <svg
        className="xm-ground"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
      >
        <path fill="#e2eaf4" d="M0 30Q200 0 400 28T800 28T1200 20V60H0Z" />
        <path fill="#fff" d="M0 45Q250 22 500 44T1000 40T1200 40V60H0Z" />
      </svg>
      {variant === "playful" && (
        <>
          <Tree style={{ left: "3%" }} />
          <Tree style={{ right: "3%" }} />
        </>
      )}
    </div>
  );
}

/** Wrap the logo (or any image) to perch a Santa hat on it. */
export function WithSantaHat({
  children,
  force,
  width = 28,
  top = "-30%",
  left = "12%",
}: {
  children: ReactNode;
  force?: boolean;
  width?: number;
  top?: string;
  left?: string;
}) {
  const on = useFestive(force);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      {on && (
        <svg
          aria-hidden="true"
          viewBox="0 0 60 48"
          width={width}
          style={{ position: "absolute", top, left, pointerEvents: "none" }}
        >
          <path fill={RED} d="M6 38Q14 4 34 4Q52 6 56 32L44 22L48 38Z" />
          <circle cx="54" cy="33" r="6" fill="#fff" />
          <rect x="2" y="34" width="50" height="12" rx="6" fill="#f4f4f2" />
        </svg>
      )}
    </span>
  );
}
