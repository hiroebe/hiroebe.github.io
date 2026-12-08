import React, { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Timing } from "./types";

// ---- テーマ ----
export const defaultTheme = {
  paper: "#F3EFE4",
  ink: "#20242E",
  muted: "#8A8678",
  line: "#D8D1BF",
  card: "#FFFDF7",
  accent: "#E0502B",
  accent2: "#2B6C8F",
  accent3: "#E5A823",
  font: '"Noto Sans CJK JP", "Noto Sans JP", sans-serif',
  mono: '"JetBrainsMono Nerd Font", "JetBrains Mono", "Noto Sans Mono CJK JP", "Noto Sans JP", monospace',
};
export type Theme = typeof defaultTheme;
export const ThemeContext = createContext<Theme>(defaultTheme);
export const useTheme = () => useContext(ThemeContext);

// ---- タイミング ----
export const SceneContext = createContext<Timing["scenes"][number] | null>(null);

/** cue名、または「シーン先頭からのフレーム数」 */
export type At = string | number;

/** cue の開始フレーム（シーン内）。"name+15" のようにずらせる */
export const useCue = (at: At): number => {
  const scene = useContext(SceneContext);
  if (typeof at === "number") return at;
  const m = /^(.+?)([+-]\d+)?$/.exec(at)!;
  const line = scene?.lines.find((l) => l.cue === m[1]);
  if (!line) throw new Error(`シーン「${scene?.id}」に cue「${m[1]}」がありません`);
  return line.from + Number(m[2] ?? 0);
};

/** at から dur フレームかけて 0→1 */
export const useProgress = (at: At, dur = 18, easing: (n: number) => number = Easing.out(Easing.cubic)) => {
  const f = useCurrentFrame();
  const s = useCue(at);
  return interpolate(f, [s, s + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
};

// ---- 部品 ----
type Base = { children?: React.ReactNode; style?: React.CSSProperties };

/** at で現れる（until を渡すとそこで消える） */
export const Appear: React.FC<Base & { at: At; until?: At; kind?: "up" | "left" | "pop" | "fade"; dur?: number }> = ({ at, until, kind = "up", dur = 16, style, children }) => {
  const p = useProgress(at, dur, kind === "pop" ? Easing.out(Easing.back(1.7)) : undefined);
  const q = useProgress(until ?? 1e9, 10);
  const tf = { up: `translateY(${(1 - p) * 36}px)`, left: `translateX(${(1 - p) * -48}px)`, pop: `scale(${0.6 + 0.4 * p})`, fade: "none" }[kind];
  return <div style={{ position: "relative", ...style, opacity: Math.min(1, p) * (1 - q), transform: tf }}>{children}</div>;
};

/** 図の領域(1680x800)内の絶対配置 */
export const Place: React.FC<Base & { x: number; y: number; w?: number; h?: number }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);

export const Center: React.FC<Base> = ({ style, children }) => (
  <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, textAlign: "center", ...style }}>{children}</div>
);

export const Heading: React.FC<Base & { size?: number }> = ({ size = 72, style, children }) => (
  <div style={{ fontSize: size, fontWeight: 900, lineHeight: 1.25, wordBreak: "auto-phrase", ...style } as React.CSSProperties}>{children}</div>
);

export const Card: React.FC<Base & { color?: string }> = ({ color, style, children }) => {
  const t = useTheme();
  return <div style={{ background: t.card, border: `4px solid ${color ?? t.ink}`, borderRadius: 16, padding: "28px 36px", fontSize: 40, fontWeight: 700, ...style }}>{children}</div>;
};

/** マーカーで塗るように強調 */
export const Mark: React.FC<Base & { at: At; color?: string }> = ({ at, color, children }) => {
  const t = useTheme();
  const p = useProgress(at, 20);
  return <span style={{ backgroundImage: `linear-gradient(transparent 62%, ${color ?? t.accent3} 62%)`, backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 100%` }}>{children}</span>;
};

/** 図の領域全面のSVG。座標は 1680x800 */
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1680 800" width={1680} height={800} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

/** 線を描く（Svg の中で使う） */
export const Draw: React.FC<{ d: string; at: At; dur?: number; color?: string; width?: number; fill?: string }> = ({ d, at, dur = 24, color, width = 6, fill = "none" }) => {
  const t = useTheme();
  const p = useProgress(at, dur, Easing.inOut(Easing.cubic));
  if (p === 0) return null;
  return <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={color ?? t.ink} strokeWidth={width} fill={fill} strokeLinecap="round" strokeLinejoin="round" />;
};

/** 矢印（Svg の中で使う） */
export const Arrow: React.FC<{ from: [number, number]; to: [number, number]; at: At; dur?: number; color?: string; width?: number }> = ({ from: [x1, y1], to: [x2, y2], at, dur = 20, color, width = 6 }) => {
  const t = useTheme();
  const p = useProgress(at, dur, Easing.inOut(Easing.cubic));
  if (p === 0) return null;
  const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p;
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, h = width * 3.2;
  return (
    <g stroke={color ?? t.ink} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1={x1} y1={y1} x2={x} y2={y} />
      <path d={`M${-h},${-h * 0.7} L0,0 L${-h},${h * 0.7}`} transform={`translate(${x} ${y}) rotate(${a})`} />
    </g>
  );
};

/** 数字のカウントアップ */
export const Count: React.FC<{ at: At; to: number; from?: number; dur?: number; digits?: number }> = ({ at, to, from = 0, dur = 36, digits = 0 }) => {
  const p = useProgress(at, dur);
  const n = from + (to - from) * p;
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{n.toLocaleString("ja-JP", { minimumFractionDigits: digits, maximumFractionDigits: digits })}</span>;
};

/** タイプされるコード */
export const Code: React.FC<{ at: At; code: string; cps?: number; size?: number; style?: React.CSSProperties }> = ({ at, code, cps = 40, size = 34, style }) => {
  const t = useTheme();
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor(((f - useCue(at)) / 30) * cps));
  return (
    <pre style={{ margin: 0, background: t.ink, color: t.paper, fontFamily: t.mono, fontSize: size, lineHeight: 1.5, padding: "32px 40px", borderRadius: 16, whiteSpace: "pre", textAlign: "left", ...style }}>
      {code.slice(0, n)}
      <span style={{ opacity: 0 }}>{code.slice(n)}</span>
    </pre>
  );
};
