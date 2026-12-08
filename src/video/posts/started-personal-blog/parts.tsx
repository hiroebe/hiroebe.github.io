import avatarT from "./avatar-t.png?url";
import React from "react";
import { Easing, Img, useCurrentFrame } from "remotion";
import { Appear, Heading, Place, Svg, useCue, useProgress, type At } from "../../kit";

// 筆者=カメレオン緑 / ブログ=オレンジ / AI・Skill=青
export const ME = "#1B9E45", BLOG = "#E0502B", AI = "#2B6C8F", YEL = "#E5A823", INK = "#20242E", PAPER = "#F3EFE4", CARD = "#FFFDF7", GRAY = "#A8A497", LINE = "#D8D1BF";
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const spring = Easing.out(Easing.back(1.7));
export const cl = (n: number) => Math.max(0, Math.min(1, n));

export const Me: React.FC<{ x: number; y: number; w?: number; flip?: boolean; rot?: number; opacity?: number }> = ({ x, y, w = 460, flip, rot = 0, opacity = 1 }) => {
  const f = useCurrentFrame();
  return <Img src={avatarT} style={{ position: "absolute", left: x, top: y + Math.sin(f / 10) * 6, width: w, height: w, imageRendering: "pixelated", transform: `scaleX(${flip ? -1 : 1}) rotate(${rot}deg)`, opacity }} />;
};

/** 原稿用紙ふうの紙 */
export const Sheet: React.FC<{ x: number; y: number; s?: number; color?: string; rot?: number; opacity?: number; label?: string }> = ({ x, y, s = 1, color = INK, rot = 0, opacity = 1, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <rect x={-80} y={-105} width={160} height={210} rx={12} fill={CARD} stroke={color} strokeWidth={7} />
    {label ? <text y={-35} fontSize={60} fontWeight={900} textAnchor="middle" fill={color}>{label}</text> : <line x1={-50} x2={50} y1={-60} y2={-60} stroke={color} strokeWidth={16} strokeLinecap="round" />}
    {[0, 1, 2].map((i) => <line key={i} x1={-50} x2={i === 2 ? 10 : 50} y1={0 + i * 35} y2={0 + i * 35} stroke={color} strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}
  </g>
);

export const Window: React.FC<{ x: number; y: number; w: number; h: number; children?: React.ReactNode; tab?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, children, tab, style }) => (
  <Place x={x} y={y} w={w} h={h} style={{ background: CARD, border: `6px solid ${INK}`, borderRadius: 20, overflow: "hidden", boxSizing: "border-box", ...style }}>
    <div style={{ height: 84, background: INK, display: "flex", alignItems: "center", gap: 14, paddingLeft: 26 }}>
      {[BLOG, YEL, ME].map((c) => <div key={c} style={{ width: 24, height: 24, borderRadius: 12, background: c }} />)}
      {tab}
    </div>
    {children}
  </Place>
);

// ---- 8 ----
/** 枝葉が伸びていく締めの絵。cues: [伸び始め, 色が混ざる, 伸びきる] */
export const makeGrow = (start: At, mixed: At, end: At): React.FC => () => {
  const f = useCurrentFrame();
  const g0 = useCue(start), both = useProgress(mixed, 16), last = useProgress(end, 70, Easing.inOut(Easing.cubic));
  const len = mix(0.3, 1, cl((f - g0) / 220)), tip = len * 1500;
  return (
    <>
      <Svg>
        <g transform={`translate(${-last * 260} 0)`}>
          <path d={`M-160,600 H${tip + last * 900}`} stroke="#6B3A3A" strokeWidth={34} strokeLinecap="round" />
          {Array.from({ length: 17 }, (_, i) => {
            const x = 60 + i * 135, p = spring(cl((tip + last * 900 - x) / 120)), up = i % 2 ? 1 : -1;
            if (tip + last * 900 <= x) return null;
            return <g key={i} transform={`translate(${x} 600) rotate(${(up > 0 ? 0 : 180) + Math.sin(f / 16 + i) * 5}) scale(${p})`}><path d="M0,10 C-90,60 -60,150 0,180 C60,150 90,60 0,10 Z" fill={i % 2 ? ME : both > 0 ? BLOG : ME} /><path d="M0,10 V140" stroke="#fff" strokeWidth={6} opacity={0.6} /></g>;
          })}
        </g>
      </Svg>
      <Me x={mix(120, 900, cl((f - g0) / 300))} y={220 - last * 6} w={540} />
      <Appear at={mixed} until={end} style={{ position: "absolute", left: 60, top: 30, display: "flex", gap: 60 }}><Heading size={76} style={{ color: ME }}>● 技術的なもの</Heading><Heading size={76} style={{ color: BLOG }}>● そうでないもの</Heading></Appear>
    </>
  );
};

