import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, type At, Draw, Heading, Svg, useCue, useProgress } from "../../kit";

// 新しいスマホ=黒ボディ+オレンジ / 今までのスマホ=青灰 / 欲しさ=赤いハート / お金=黄
const INK = "#20242E", PAPER = "#F3EFE4", CARD = "#FFFDF7", OLD = "#7E93A3", OR = "#E0502B", GOLD = "#E5A823", HEART = "#DD4A6B", SKIN = "#F3C9A0", CASE = "#6FA58C", GRAY = "#A9A596", BLUE = "#2B6C8F";
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const spring = Easing.out(Easing.back(1.7));

/** from〜until だけ見える層 */
const Show: React.FC<{ from: At; until?: At; children: React.ReactNode }> = ({ from, until, children }) => {
  const a = useProgress(from, 10), b = useProgress(until ?? 1e9, 10);
  const o = a * (1 - b);
  return o === 0 ? null : <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;
};
const Bg: React.FC<{ color: string; opacity?: number }> = ({ color, opacity = 1 }) => <div style={{ position: "absolute", left: -120, top: -80, width: 1920, height: 1080, background: color, opacity }} />;
const T: React.FC<{ x: number; y: number; s?: number; c?: string; children: React.ReactNode; o?: number }> = ({ x, y, s = 56, c = INK, children, o = 1 }) => <text x={x} y={y} fontSize={s} fontWeight={900} fill={c} textAnchor="middle" opacity={o}>{children}</text>;

type Mood = "smile" | "flat" | "sad" | "shock" | "sleepy" | "love" | "none";
const heartD = "M0,38 C-60,-4 -44,-48 -16,-44 C-6,-42 0,-34 0,-26 C0,-34 6,-42 16,-44 C44,-48 60,-4 0,38 Z";
const Heart: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = HEART, o = 1 }) => <path d={heartD} transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity={o} />;

const Face: React.FC<{ mood: Mood; c?: string }> = ({ mood, c = INK }) => {
  const f = useCurrentFrame();
  const blink = f % 80 < 4;
  if (mood === "none") return null;
  const mouth = { smile: "M-34,30 Q0,66 34,30", flat: "M-28,44 H28", sad: "M-32,56 Q0,24 32,56", shock: "", sleepy: "M-16,46 H16", love: "M-34,28 Q0,70 34,28", none: "" }[mood];
  return (
    <g stroke={c} strokeWidth={10} strokeLinecap="round" fill="none">
      {mood === "love" ? [-46, 46].map((x) => <Heart key={x} x={x} y={-16} s={0.55} />)
        : mood === "sleepy" || blink ? <path d="M-62,-14 h32 M30,-14 h32" />
        : mood === "shock" ? [-46, 46].map((x) => <circle key={x} cx={x} cy={-16} r={18} strokeWidth={8} />)
        : [-46, 46].map((x) => <ellipse key={x} cx={x} cy={-14} rx={9} ry={14} fill={c} stroke="none" />)}
      {mood === "shock" ? <ellipse cx={0} cy={48} rx={18} ry={24} fill={c} stroke="none" /> : <path d={mouth} />}
    </g>
  );
};

/** スマホ。中心が原点、240x480 */
const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; body?: string; screen?: string; back?: string; split?: string; mood?: Mood; o?: number; casing?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, body = INK, screen = "#E9F0F2", back, split, mood = "flat", o = 1, casing = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {casing > 0 && <rect x={-140} y={-260} width={280} height={520} rx={48} fill={CASE} opacity={casing} />}
    <rect x={-120} y={-240} width={240} height={480} rx={36} fill={back ?? body} stroke={back ? INK : "#fff"} strokeWidth={back ? 6 : 4} />
    {back ? (
      <>
        {split && <path d="M-117,80 H117 V204 a33,33 0 0 1 -33,33 H-84 a33,33 0 0 1 -33,-33 Z" fill={split} />}
        <circle cx={-56} cy={-168} r={38} fill="#3A4152" stroke="#8B93A5" strokeWidth={6} /><circle cx={-56} cy={-168} r={15} fill="#6FB6F2" />
      </>
    ) : (
      <>
        <rect x={-106} y={-222} width={212} height={444} rx={24} fill={screen} />
        <Face mood={mood} />
      </>
    )}
    {children}
  </g>
);

const Rays: React.FC<{ x: number; y: number; r0: number; r1: number; color?: string; n?: number; w?: number; o?: number }> = ({ x, y, r0, r1, color = GOLD, n = 20, w = 16, o = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${f * 0.5})`} stroke={color} strokeWidth={w} strokeLinecap="round" opacity={o}>
      {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} />; })}
    </g>
  );
};
const Confetti: React.FC = () => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: 44 }, (_, i) => <rect key={i} x={((i * 197) % 1900) - 110 + Math.sin(f / 12 + i) * 24} y={((i * 131 + f * (5 + (i % 4))) % 1150) - 110} width={24} height={15} rx={3} fill={[OR, GOLD, HEART, CASE][i % 4]} />)}</>;
};
const Tag: React.FC<{ x: number; y: number; w?: number; s?: number; rot?: number; o?: number; text: string; c?: string }> = ({ x, y, w = 280, s = 1, rot = 0, o = 1, text, c = GOLD }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d={`M${-w / 2 - 50},0 L${-w / 2},-56 H${w / 2} V56 H${-w / 2} Z`} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={-w / 2 - 8} r={12} fill={PAPER} stroke={INK} strokeWidth={5} />
    <T x={10} y={20} s={56}>{text}</T>
  </g>
);
/** 欲しさメーター（縦） */
const Meter: React.FC<{ x: number; y: number; h?: number; v: number; label?: string }> = ({ x, y, h = 540, v, label = "欲しさ" }) => {
  const f = useCurrentFrame();
  const fill = clamp(v) * (h - 20);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-50} y={0} width={100} height={h} rx={50} fill={CARD} stroke={INK} strokeWidth={8} />
      <rect x={-40} y={h - 10 - fill} width={80} height={fill} rx={40} fill={HEART} />
      <Heart x={0} y={h + 30} s={1.9 + Math.sin(f / (8 - clamp(v) * 5)) * 0.14 * clamp(v)} />
      <T x={0} y={-30} s={56}>{label}</T>
    </g>
  );
};
const Finger: React.FC<{ x: number; y: number; rot?: number; len?: number; w?: number }> = ({ x, y, rot = 0, len = 300, w = 80 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} strokeLinecap="round">
    <line x1={0} y1={w / 2} x2={0} y2={len} stroke={INK} strokeWidth={w + 12} /><line x1={0} y1={w / 2} x2={0} y2={len} stroke={SKIN} strokeWidth={w} />
    <path d={`M${-w * 0.2},${w * 0.18} q${w * 0.2},-14 ${w * 0.4},0`} stroke="#fff" strokeWidth={8} fill="none" />
  </g>
);

// ---- 1 ----
const Bought: React.FC = () => {
  const f = useCurrentFrame();
  const pop = useProgress(0, 18, spring), px = useProgress("pixel", 16, spring), ten = useProgress("ten", 16, spring), want = useProgress("want", 30), line = useProgress("years+10", 150, Easing.linear), old = useProgress("old+60", 16, spring), dull = useProgress("old", 16, spring), both = useProgress("both", 14, spring);
  return (
    <>
      <Show from={-20} until="pixel-6">
        <Bg color={OR} />
        <Svg><Rays x={840} y={400} r0={340} r1={1100} color="#EC7A58" w={50} /><Phone x={840} y={400} s={1.25 * pop} rot={Math.sin(f / 5) * 4} mood="love" /></Svg>
      </Show>
      <Show from="pixel-6" until="years">
        <Svg>
          <Phone x={430} y={370} s={px} body={OLD} mood={want > 0.5 ? "flat" : "smile"} rot={Math.sin(f / 12) * 2} />
          <T x={430} y={775} s={72} o={clamp(px)}>Pixel 7</T>
          <g opacity={clamp(ten)}><Rays x={1250} y={370} r0={300} r1={350} o={0.8} /></g>
          <Phone x={1250} y={370} s={ten} body={BLUE} mood="smile" />
          <T x={1250} y={775} s={72} o={clamp(ten)}>Pixel 10</T>
          <Arrow at="want" from={[640, 370]} to={[900, 370]} color={HEART} width={18} />
          {want > 0 && <Heart x={770} y={250} s={want * (1.2 + Math.sin(f / 4) * 0.1)} />}
        </Svg>
      </Show>
      <Show from="years" until="old">
        <Svg>
          <path d="M160,60 V680 H1560" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <T x={330} y={70} s={64} c={HEART}>ワクワク</T>
          <path d="M180,150 C520,150 700,560 1000,610 S1400,650 1520,652" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - line} stroke={HEART} strokeWidth={18} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => { const p = clamp((line - 0.1 - i * 0.17) * 8); return <Phone key={i} x={540 + i * 220} y={mix(760, [110, 250, 370, 420, 440][i], p)} s={0.5 * p} body={BLUE} mood={i < 1 ? "smile" : i < 3 ? "flat" : "sleepy"} />; })}
          <T x={1480} y={760} s={48}>年</T>
        </Svg>
      </Show>
      <Show from="old">
        <Svg>
          <Phone x={480} y={360} s={dull} body={GRAY} mood="sleepy" />
          <g transform="translate(640 120)" opacity={clamp(dull)}>{[0, 1, 2].map((i) => <T key={i} x={i * 50} y={-i * 46 + Math.sin(f / 10 + i) * 10} s={56 + i * 16} c={GRAY}>Z</T>)}</g>
          <g transform={`translate(1200 350) scale(${Math.max(0, old)})`}>
            <circle r={210} fill={SKIN} stroke={INK} strokeWidth={10} />
            <path d="M-200,-60 Q-250,70 -150,150 M200,-60 Q250,70 150,150" stroke="#fff" strokeWidth={50} strokeLinecap="round" fill="none" />
            <g transform="translate(0 -20) scale(1.5)"><Face mood="flat" /></g>
            <path d="M-130,60 Q0,20 130,60 Q110,300 0,330 Q-110,300 -130,60 Z" fill="#fff" stroke={INK} strokeWidth={6} />
            <path d="M-110,-95 l70,-14 M110,-95 l-70,-14" stroke="#fff" strokeWidth={26} strokeLinecap="round" />
          </g>
          <T x={480} y={765} s={60} o={clamp(dull)}>機種のせい？</T><T x={1200} y={765} s={60} o={clamp(old)}>年のせい？</T>
          {[480, 1200].map((x) => <circle key={x} cx={x} cy={360} r={330 * Math.max(0, both)} fill="none" stroke={OR} strokeWidth={26} opacity={clamp(both)} />)}
        </Svg>
      </Show>
    </>
  );
};

// ---- 2 ----
const CaseScene: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = useCue("crack"), fall = clamp((f - c0 - 45) / 40), pr = useProgress("price", 18, spring), nah = useProgress("nah+30", 26, Easing.in(Easing.cubic)), idea = useProgress("idea", 16, spring);
  const shake = f < c0 + 60 ? Math.sin(f * 1.6) * 5 : 0;
  return (
    <>
      <Show from={-20} until="idea">
        <Svg>
          <g transform={`translate(${480 + shake} 380)`}>
            <rect x={-168} y={-312} width={336} height={624} rx={58} fill={CASE} />
            <path d="M168,-200 l-30,50 l26,40 l-30,50" stroke={INK} strokeWidth={9} fill="none" opacity={f > c0 + 20 ? 1 : 0} />
            <path d="M-168,240 l40,-40 l-20,-60 l24,-30" stroke={INK} strokeWidth={9} fill="none" opacity={f > c0 + 34 ? 1 : 0} />
            <rect x={110} y={200} width={62} height={116} fill={PAPER} opacity={fall > 0 ? 1 : 0} />
            <rect x={-172} y={-316} width={80} height={110} fill={PAPER} opacity={fall > 0 ? 1 : 0} />
            <path d="M110,240 h60 v30 q0,40 -60,40 Z" fill={CASE} transform={`translate(${fall * 60} ${fall * fall * 560}) rotate(${fall * 80} 140 270)`} opacity={fall > 0 ? 1 : 0} />
            <path d="M-170,-310 h60 v64 h-60 Z" fill={CASE} transform={`translate(${-fall * 60} ${fall * fall * 1000}) rotate(${-fall * 120} -140 -280)`} opacity={fall > 0 ? 1 : 0} />
          </g>
          <Phone x={480 + shake} y={380} s={1.2} body={OLD} mood={fall > 0.2 ? "sad" : "flat"} />
          <g transform={`translate(${nah * 900} 0) rotate(${nah * 30} 1150 380)`}>
            <g transform={`translate(1130 380) scale(${Math.max(0, pr)})`}>
              <path fillRule="evenodd" d="M-168,-264 a48,48 0 0 1 48,-48 H120 a48,48 0 0 1 48,48 V264 a48,48 0 0 1 -48,48 H-120 a-48,48 0 0 1 -48,-48 Z M-120,-264 V264 H120 V-264 Z" fill={CASE} />
              <rect x={-168} y={-312} width={336} height={624} rx={50} fill="none" stroke={CASE} strokeWidth={34} /><rect x={-150} y={-295} width={300} height={590} rx={36} fill="#A9CDBA" />
              <T x={0} y={20} s={64}>ケース</T>
            </g>
            <Tag x={1330} y={560} s={Math.max(0, pr)} rot={-8 + Math.sin(f / 9) * 5} text="¥ ¥ ¥" />
          </g>
        </Svg>
      </Show>
      <Show from="idea">
        <Bg color="#FBE9B8" />
        <Svg>
          <Rays x={840} y={380} r0={370} r1={420 + Math.sin(f / 6) * 24} o={clamp(idea)} />
          <g transform={`translate(840 380) scale(${Math.max(0, idea)}) rotate(${Math.sin(f / 10) * 6})`}>
            <rect x={-140} y={-270} width={280} height={540} rx={44} fill={CARD} stroke={INK} strokeWidth={10} strokeDasharray="34 24" strokeDashoffset={f * 2} />
            <T x={0} y={85} s={240} c={OR}>?</T>
          </g>
          <Phone x={300} y={480} s={0.7} body={OLD} mood="shock" rot={Math.sin(f / 3) * 4} casing={1} />
          <Heart x={1320} y={330 + Math.sin(f / 8) * 16} s={1.8 * Math.max(0, idea)} />
        </Svg>
      </Show>
    </>
  );
};

// ---- 3 ----
const HIST: [string, string, string, number][] = [["iPhone", "4S", "#4B5563", 0.5], ["iPhone", "5c", "#6FA58C", 0.53], ["iPhone", "6s", "#C9A36A", 0.58], ["Galaxy", "S8", "#5B6BA5", 0.62], ["Galaxy", "S10", "#8A6FA5", 0.65], ["Pixel", "5", "#4E8A7B", 0.65], ["Pixel", "7", OLD, 0.7]];
const Walker: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const p = useProgress(`p${i}`, 18, Easing.out(Easing.cubic));
  const done = useProgress("done", 10);
  const [a, b, c, s] = HIST[i];
  const x = mix(1900, 130 + i * 237, p), hop = Math.abs(Math.sin(f / 5 + i)) * 24 * Math.max(1 - p, done);
  return (
    <g opacity={p > 0 ? 1 : 0}>
      {[-1, 1].map((d) => <line key={d} x1={x + d * 34} y1={500} x2={x + d * 34 + Math.sin(f / 4 + d) * 20 * (1 - p)} y2={560} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
      <Phone x={x} y={510 - 240 * s - hop} s={s} body={c} mood="smile" />
      <T x={x} y={640} s={44}>{a}</T><T x={x} y={700} s={56} c={c}>{b}</T>
    </g>
  );
};
const History: React.FC = () => {
  const f = useCurrentFrame();
  const high = useProgress("high", 60, Easing.in(Easing.quad)), none = useProgress("none", 80, Easing.linear), dull = useProgress("dull", 16);
  return (
    <>
      <Show from={-20} until="dull">
        <Svg>
          <Draw d="M-120,562 H1800" at={4} dur={40} width={10} />
          {HIST.map((_, i) => <Walker key={i} i={i} />)}
        </Svg>
      </Show>
      <Show from="dull">
        <Svg>
          <line x1={-120} y1={700} x2={1800} y2={700} stroke={INK} strokeWidth={10} />
          {[0, 1, 2].map((i) => <Phone key={i} x={270 + i * 250} y={mix(1000, 500, dull) - 0 * i} s={0.8} body={GRAY} mood="flat" rot={Math.sin(f / 20 + i) * 2} />)}
          <T x={520} y={230} s={64} c={GRAY}>最近の機種</T>
          <rect x={1140} y={695 - high * 900} width={240} height={high * 900} fill={GOLD} stroke={INK} strokeWidth={high > 0 ? 8 : 0} />
          {Array.from({ length: Math.floor(high * 9) }, (_, i) => <T key={i} x={1260} y={660 - i * 98} s={72}>¥</T>)}
          <T x={1520} y={420} s={72} o={high}>価格</T>
          <Arrow at="high+20" from={[1520, 340]} to={[1520, 90]} color={OR} width={18} dur={30} />
          {none > 0 && <g transform={`translate(${mix(1900, -300, none)} ${620 - Math.abs(Math.sin(none * 14)) * 110}) rotate(${-none * 1400})`} stroke="#9A7B4F" strokeWidth={9} fill="none">{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} rx={80} ry={38 + i * 8} transform={`rotate(${i * 36})`} />)}</g>}
        </Svg>
      </Show>
    </>
  );
};

// ---- 4 ----
const AppearScene: React.FC = () => {
  const f = useCurrentFrame();
  const a = useProgress("appear", 24, Easing.out(Easing.cubic)), n = useProgress("name", 16), h = useProgress("half", 14), prog = useProgress("half2", 60, Easing.linear);
  const bang = useProgress("but", 12, spring);
  return (
    <>
      <Bg color="#1B2233" />
      <Show from={-20} until="half">
        <Svg>
          <path d="M840,-120 L440,900 H1240 Z" fill="#FFF3C4" opacity={a * 0.25 * (1 - n)} />
          <Rays x={mix(840, 420, n)} y={380} r0={350} r1={350 + a * (120 - n * 70 + Math.sin(f / 5) * 20)} o={a} />
          <Phone x={mix(840, 420, n)} y={mix(-400, 380, a)} s={1.15} body="#0E1016" mood="smile" rot={(1 - a) * 180 + Math.sin(f / 10) * 3} />
          {a === 0 && <T x={840} y={480} s={Math.max(1, 360 * bang)} c={GOLD}>！</T>}
        </Svg>
        <Appear at="name" kind="left" style={{ position: "absolute", left: 900, top: 230 }}><Heading size={140} style={{ color: "#fff", lineHeight: 1.1 }}>CMF Phone<br /><span style={{ color: "#FF8A5C" }}>2 Pro</span></Heading></Appear>
      </Show>
      <Show from="half">
        <Svg>
          <line x1={250} y1={560} x2={1430} y2={560} stroke="#4A536B" strokeWidth={20} strokeLinecap="round" />
          <line x1={250} y1={560} x2={mix(250, 1430, prog)} y2={560} stroke={GOLD} strokeWidth={20} strokeLinecap="round" />
          <circle cx={250} cy={560} r={30} fill={GOLD} /><circle cx={1430} cy={560} r={30} fill={prog > 0.98 ? GOLD : "#4A536B"} />
          <T x={250} y={680} s={60} c="#fff">発売</T><T x={1430} y={680} s={60} c="#fff">発見</T>
          <Phone x={250} y={330} s={0.7} body="#0E1016" mood={prog > 0.5 ? "sleepy" : "smile"} />
          <g opacity={h}><circle cx={mix(250, 1430, prog)} cy={560} r={46} fill="#fff" /></g>
          <T x={1430} y={430} s={mix(1, 220, clamp(prog * 6 - 5))} c={GOLD}>!?</T>
        </Svg>
        <Appear at="half2+30" kind="pop" style={{ position: "absolute", left: 440, top: 200, width: 800, textAlign: "center" }}><Heading size={170} style={{ color: "#fff" }}>半年</Heading></Appear>
      </Show>
    </>
  );
};

// ---- 5 ----
const Spec: React.FC = () => {
  const f = useCurrentFrame();
  const v0 = useProgress("s0", 24, spring), v1 = useProgress("s1", 24, spring), v2 = useProgress("s2+50", 24, spring), v3 = useProgress("s3b", 30, spring), v4 = useProgress("s4", 24, spring), v5 = useProgress("s5", 30, spring);
  const v = 0.2 + 0.25 * v0 + 0.15 * v1 + 0.2 * v2 - 0.45 * v3 - 0.08 * v4 + 0.68 * v5;
  const gauge = useProgress("s1", 40, spring), tap = useProgress("s2+50", 18), pull = Math.sin(f / 4) * 8, no = useProgress("s3b", 12, spring), price = useProgress("s5", 18, spring), bob = Math.sin(f / 12) * 8;
  const up = f > useCue("s5") || (f > useCue("s0") && f < useCue("s3b"));
  return (
    <>
      <Show from={-20} until="s0"><Svg>
        <Phone x={640} y={400} s={1.2} mood="smile" />
        <g transform={`translate(${640 + Math.sin(f / 11) * 130} ${380 + Math.cos(f / 11) * 130})`}><circle r={130} fill="#BFE0EE88" stroke={INK} strokeWidth={22} /><line x1={96} y1={96} x2={230} y2={230} stroke={INK} strokeWidth={40} strokeLinecap="round" /></g>
      </Svg></Show>
      <Show from="s0" until="s1"><Svg>
        <Rays x={450} y={400} r0={340} r1={400 + Math.sin(f / 5) * 20} />
        <Phone x={450} y={400 + bob} s={1.1} back="#2A2F3B" />
        <rect x={970} y={130 + bob * 3} width={44} height={540} rx={20} fill={INK} /><rect x={1014} y={200 + bob * 3} width={14} height={80} rx={6} fill="#6B7385" />
        <g stroke={OR} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M810,400 H940 M910,370 l30,30 l-30,30 M1170,400 H1045 M1075,370 l-30,30 l30,30" /></g>
        <T x={992} y={770} s={64}>薄い！</T>
      </Svg></Show>
      <Show from="s1" until="s2"><Svg>
        {["#C9C2AE", GOLD, CASE].map((c, i) => { const p = (d: number) => `${640 + 340 * Math.cos((d * Math.PI) / 180)},${560 + 340 * Math.sin((d * Math.PI) / 180)}`; return <path key={c} d={`M${p(180 + i * 60)} A340,340 0 0 1 ${p(240 + i * 60)}`} stroke={c} strokeWidth={100} fill="none" />; })}
        <g transform={`translate(640 560) rotate(${mix(-85, 45, gauge) + Math.sin(f / 3) * 2})`}><path d="M-22,0 L0,-310 L22,0 Z" fill={INK} /><circle r={42} fill={INK} /></g>
        <T x={640} y={710} s={72}>十分</T>
      </Svg></Show>
      <Show from="s2" until="s3"><Svg>
        <rect x={380} y={590} width={520} height={130} rx={30} fill={INK} /><rect x={430} y={574} width={420} height={40} rx={20} fill={tap > 0.8 ? "#59C08A" : BLUE} />
        {[0, 1, 2].map((i) => { const u = ((f * 1.2 + i * 20) % 60) / 60; return <path key={i} d={`M${640 - 60 - u * 160},${550 - u * 120} Q640,${480 - u * 170} ${640 + 60 + u * 160},${550 - u * 120}`} stroke={BLUE} strokeWidth={14} fill="none" strokeLinecap="round" opacity={(1 - u) * tap} />; })}
        <Phone x={640} y={mix(180, 330, tap)} s={0.8} rot={mix(0, 78, tap)} mood={tap > 0.5 ? "smile" : "flat"} />
        <T x={1080} y={540} s={84} c={BLUE}>FeliCa</T>
        <Draw d="M1010,630 l50,50 l100,-120" at="s2+60" color="#3FA36F" width={26} />
      </Svg></Show>
      <Show from="s3" until="s4"><Svg>
        <g transform={`translate(${mix(260, 0, clamp(no)) } 0)`}><Phone x={520 + pull} y={400} s={1.2} back="#E98A4E"  /></g>
        <g opacity={1 - clamp(no)}><Phone x={520} y={400} s={1.2} back="#555D70" /></g>
        <g transform={`translate(520 400) scale(${Math.max(0, no)})`}>
          <path d="M-200,-120 L200,120 M-200,120 L200,-120" stroke={INK} strokeWidth={34} strokeDasharray="36 12" />
          <path d="M-50,-30 v-50 a50,50 0 0 1 100,0 v50" stroke={INK} strokeWidth={22} fill="none" /><rect x={-90} y={-40} width={180} height={150} rx={20} fill={GOLD} stroke={INK} strokeWidth={8} /><circle cy={30} r={20} fill={INK} />
        </g>
        <g transform={`translate(1060 400) scale(${Math.max(0, no)}) rotate(${Math.sin(f * 1.2) * 4})`}><circle r={180} fill={SKIN} stroke={INK} strokeWidth={10} /><g transform="scale(1.9)"><Face mood="shock" /></g></g>
      </Svg></Show>
      <Show from="s4" until="s5"><Svg>
        <Phone x={640} y={400} s={0.95} rot={-90} mood="none" screen="#27496B" />
        {[0, 1, 2].map((i) => { const u = ((f + i * 16) % 48) / 48; return <path key={i} d={`M${910 + u * 120},${330 - u * 90} Q${960 + u * 190},400 ${910 + u * 120},${470 + u * 90}`} stroke={OR} strokeWidth={16} fill="none" strokeLinecap="round" opacity={1 - u} />; })}
        <path d="M330,330 Q280,400 330,470 M280,290 Q200,400 280,510" stroke={GRAY} strokeWidth={12} strokeDasharray="10 22" fill="none" strokeLinecap="round" />
        <T x={640} y={425} s={72} c="#fff">モノラル</T>
      </Svg></Show>
      <Show from="s5"><Svg>
        <Rays x={640} y={400} r0={370} r1={370 + 90 * clamp(price)} />
        <Phone x={640} y={380} s={1.15} mood="love" rot={Math.sin(f / 6) * 4} />
        <Tag x={760} y={590} w={360} s={1.25 * Math.max(0, price)} rot={-8} text="4万円台" />
      </Svg></Show>
      <Svg>
        <Meter x={1500} y={80} v={v} />
        {f > useCue("s0") && <T x={1390} y={mix(640, 120, clamp(v))} s={90} c={up ? HEART : BLUE}>{up ? "▲" : "▼"}</T>}
      </Svg>
    </>
  );
};

// ---- 6 ----
const COVERS = [OR, CASE, GOLD, BLUE];
const Cover: React.FC = () => {
  const f = useCurrentFrame();
  const s0 = useCue("swap"), n = Math.max(0, f - s0), k = Math.floor(n / 24) % 4, u = clamp((n % 24) / 12), sad = useProgress("sad", 16), sok = useProgress("sokketsu", 12, spring), st = f >= s0;
  return (
    <>
      <Show from={-20} until="sad"><Svg>
        <Phone x={840} y={400} s={1.4} back="#555D70" />
        {st && <g transform={`translate(${840 - u * 900} ${400 - u * 60}) rotate(${-u * 50})`} opacity={1 - u}><Plate c={COVERS[(k + 3) % 4]} /></g>}
        <g transform={st ? `translate(${mix(1740, 840, u)} 400)` : "translate(840 400)"}><Plate c={st ? COVERS[k] : COVERS[3]} /></g>
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={[693, 987, 693, 987][i]} cy={[90, 90, 710, 710][i]} r={14} fill={INK} />)}
        <T x={330} y={300} s={72} c={GRAY}>CMF Phone</T><T x={330} y={560} s={300} c={GRAY}>1</T>
      </Svg></Show>
      <Show from="sad" until="sokketsu"><Bg color="#C9D6E2" /><Svg>
        <g transform={`translate(620 ${390})`}><Phone x={0} y={0} s={1.3} mood="sad" />{[-1, 1].map((d) => { const u2 = ((f + (d + 1) * 12) % 40) / 40; return <circle key={d} cx={d * 60} cy={20 + u2 * 330} r={20} fill="#4E9BE0" opacity={sad * (1 - u2)} />; })}</g>
        <g transform={`translate(${1100 + sad * 60} ${430 - sad * 110}) rotate(${sad * 14 + Math.sin(f / 10) * 4}) scale(.75)`} opacity={0.75}><Plate c={OR} /><path d="M-160,-100 C-360,-260 -400,-20 -190,0 M160,-100 C360,-260 400,-20 190,0" fill="#fff" stroke={INK} strokeWidth={8} /></g>
      </Svg></Show>
      <Show from="sokketsu"><Svg>
        <Meter x={1380} y={80} v={0.5 + 0.5 * sok} />
        <g opacity={0.45}><Phone x={380} y={400} s={1.2} back={OR} /><rect x={220} y={96} width={320} height={608} rx={50} fill="none" stroke={INK} strokeWidth={8} strokeDasharray="26 20" strokeDashoffset={-f * 2} /></g>
        <g transform={`translate(860 400) rotate(-10) scale(${Math.max(0, mix(2, 1, sok))})`} opacity={clamp(sok)}><rect x={-250} y={-140} width={500} height={280} rx={30} fill={CARD} stroke={OR} strokeWidth={22} /><T x={0} y={72} s={200} c={OR}>即決</T></g>
      </Svg></Show>
    </>
  );
};
const Plate: React.FC<{ c: string }> = ({ c }) => <g><rect x={-168} y={-336} width={336} height={672} rx={50} fill={c} stroke={INK} strokeWidth={8} /><circle cx={-78} cy={-235} r={60} fill={PAPER} stroke={INK} strokeWidth={8} /><circle cx={-78} cy={-235} r={44} fill="#3A4152" /></g>;

// ---- 7 ----
const Gorilla: React.FC<{ sad?: boolean }> = ({ sad }) => (
  <g><circle r={78} cy={-10} fill="#3B3F4A" /><circle cx={-74} cy={-10} r={22} fill="#3B3F4A" /><circle cx={74} cy={-10} r={22} fill="#3B3F4A" /><ellipse cy={14} rx={58} ry={56} fill="#8B7F78" /><path d="M-50,-34 Q0,-54 50,-34" stroke={INK} strokeWidth={16} strokeLinecap="round" /><circle cx={-24} cy={-12} r={8} fill={INK} /><circle cx={24} cy={-12} r={8} fill={INK} /><path d="M-10,14 h2 M8,14 h2" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d={sad ? "M-26,50 Q0,32 26,50" : "M-28,38 Q0,60 28,38"} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={sad ? "M-60,90 L-84,170 M60,90 L84,170" : "M-50,110 L-92,130 L-84,66 M50,110 L92,130 L84,66"} stroke="#3B3F4A" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" /><rect x={-58} y={76} width={116} height={120} rx={40} fill="#3B3F4A" /></g>
);
const Naked: React.FC = () => {
  const f = useCurrentFrame();
  const off = useProgress("naked+14", 24), cs = useProgress("case+40", 40), film = useProgress("film", 30), th = useProgress("thick", 30), tag = useProgress("thick+80", 16, spring);
  return (
    <>
      <Show from={-20} until="case"><Svg>
        <Rays x={840} y={400} r0={370} r1={370 + off * 90} o={off} />
        <Phone x={840} y={400 - Math.abs(Math.sin(f / 7)) * 24 * off} s={1.2} mood={off > 0.5 ? "love" : "flat"} />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${840 + d * off * 900} ${400 - off * 200}) rotate(${d * off * 70})`} opacity={1 - off}><path d={d < 0 ? "M0,-316 H-126 a48,48 0 0 0 -48,48 V268 a48,48 0 0 0 48,48 H0 Z" : "M0,-316 H126 a48,48 0 0 1 48,48 V268 a48,48 0 0 1 -48,48 H0 Z"} fill={CASE} stroke={INK} strokeWidth={8} /><circle cx={d * 24} cy={-100} r={14} fill={INK} /><circle cx={d * 24} cy={60} r={14} fill={INK} /></g>)}
      </Svg></Show>
      <Show from="case" until="glass"><Svg>
        <Rays x={840} y={400} r0={370} r1={460} o={1 - cs} />
        <Phone x={840} y={400} s={1.25} back="#2A2F3B"><path d="M-120,20 L120,-60 M-120,90 L120,10" stroke={OR} strokeWidth={18} /><circle cx={50} cy={150} r={44} fill={GOLD} /></Phone>
        <rect x={670} y={mix(900, 80, cs)} width={340} height={640} rx={54} fill={CASE} stroke={INK} strokeWidth={8} opacity={cs > 0 ? 1 : 0} />
        <T x={840} y={mix(1200, 430, cs)} s={110} c="#fff" o={cs}>…</T>
      </Svg></Show>
      <Show from="glass" until="thick"><Svg>
        <Phone x={840} y={400} s={1.4} mood="none" screen="#CFE4D2" />
        <g transform={`translate(840 ${370 - Math.abs(Math.sin(f / 5)) * 20 * (1 - film)}) scale(1.35)`}><Gorilla sad={film > 0.5} /></g>
        {film === 0 && [0, 1, 2].map((i) => { const u = ((f + i * 14) % 42) / 42; return <g key={i} transform={`translate(${mix(1500, 1040, Math.min(1, u * 2)) + Math.max(0, u - 0.5) * 500} ${200 + i * 180 - Math.max(0, u - 0.5) * 300}) rotate(${u * 720})`} opacity={1 - Math.max(0, u - 0.6) * 2.5}><path d="M-40,0 L40,-12 L40,12 Z" fill={OR} /></g>; })}
        <g transform={`translate(${mix(1300, 0, film)} 0)`}><rect x={690} y={86} width={300} height={626} rx={30} fill="#B9D3E8" opacity={0.62} stroke="#6F93B3" strokeWidth={6} /><path d="M740,300 L880,120 M760,420 L960,150" stroke="#fff" strokeWidth={16} opacity={0.8} strokeLinecap="round" /></g>
      </Svg></Show>
      <Show from="thick"><Svg>
        <rect x={420} y={130} width={60} height={540} rx={24} fill={INK} />
        <T x={450} y={770} s={60}>裸</T>
        <rect x={1000 - th * 70} y={130 - th * 24} width={60 + th * 110} height={540 + th * 48} rx={40} fill={CASE} stroke={INK} strokeWidth={8} /><rect x={1000} y={130} width={60} height={540} rx={24} fill={INK} /><rect x={1070 + (1 - th) * 400} y={140} width={18} height={520} rx={8} fill="#8FB4D3" opacity={th} />
        <T x={1030} y={790} s={60}>ケース＋フィルム</T>
        <g opacity={th} stroke={OR} strokeWidth={14} strokeLinecap="round" fill="none"><path d={`M930,60 H1110 M930,36 V84 M1110,36 V84 M420,60 H480 M420,36 V84 M480,36 V84`} /></g>
        <Tag x={1400} y={370 + Math.sin(f / 9) * 8} s={1.1 * Math.max(0, tag)} rot={-8} text="¥ ¥ ¥" />
      </Svg></Show>
    </>
  );
};

// ---- 8 綱渡り ----
const Courage: React.FC = () => {
  const f = useCurrentFrame();
  const walk = useProgress("drop", 170, Easing.linear), ten = useProgress("ten", 16, spring), fear = useProgress("fear", 12), four = useProgress("four", 20), walk2 = useProgress("four+10", 190, Easing.linear), must = useProgress("must+20", 24, spring);
  const fearNow = fear * (1 - four);
  const x = mix(180, 800, walk), sag = (px: number) => 480 + 60 * Math.sin((clamp((px + 120) / 1920)) * Math.PI) + Math.sin(f * 1.4) * 12 * fearNow;
  const x2 = mix(180, 1120, walk2);
  const cf = useCue("must");
  const t2 = clamp((f - cf) / 40);
  const ren = (px: number, node: React.ReactNode, rot: number) => (
    <g transform={`translate(${px} ${sag(px)}) rotate(${rot})`}>
      <line x1={-30} y1={-60} x2={-30 + Math.sin(f / 5) * 14} y2={0} stroke={INK} strokeWidth={16} strokeLinecap="round" /><line x1={30} y1={-60} x2={30 - Math.sin(f / 5) * 14} y2={0} stroke={INK} strokeWidth={16} strokeLinecap="round" />
      {node}
      <line x1={-260} y1={-115} x2={260} y2={-115} stroke="#9A7B4F" strokeWidth={16} strokeLinecap="round" />
    </g>
  );
  return (
    <>
      <Bg color="linear-gradient(#CFE4F2 0 45%, #7E93A8)" /><Bg color="linear-gradient(#8EA0B8, #2B3550)" opacity={fearNow} />
      <Svg>
        <path d="M-120,490 H20 L-10,1000 H-120 Z M1800,490 H1660 L1690,1000 H1800 Z" fill="#6B5B4B" />
        <path d={`M0,${490} Q840,${610 + Math.sin(f * 1.4) * 24 * fearNow} 1680,490`} stroke={INK} strokeWidth={10} fill="none" />
        <g opacity={1 - four} transform={`translate(0 0)`}>
          {ren(x, <><Phone x={0} y={-230} s={0.78} body={OLD} mood={fear > 0 ? "shock" : "smile"} screen={fear > 0 ? "#B9CBE8" : "#E9F0F2"} />{fear > 0 && [-1, 1].map((d) => <circle key={d} cx={d * (110 + (f % 20) * 3)} cy={-380 + (f % 20) * 4} r={14} fill="#4E9BE0" />)}</>, Math.sin(f / (fear > 0 ? 2.5 : 9)) * (fear > 0 ? 9 : 4))}
          <Tag x={x + 330} y={170} w={340} s={Math.max(0, ten)} rot={Math.sin(f / 8) * 5} text="10万円前後" />
        </g>
        <g opacity={four}>
          {ren(x2, <Phone x={0} y={-240 - Math.max(0, must) * 20} s={0.85} mood={must > 0 ? "love" : "smile"} casing={t2 > 0.2 ? 0 : 1} />, Math.sin(f / 9) * 3)}
          {t2 > 0.2 && <g transform={`translate(${x2 + t2 * 700} ${sag(x2) - 240 - Math.sin(t2 * 3) * 300}) rotate(${t2 * 300})`} opacity={1 - t2 * 0.9}><rect x={-119} y={-221} width={238} height={442} rx={40} fill={CASE} stroke={INK} strokeWidth={6} /></g>}
          <Rays x={x2} y={sag(x2) - 240} r0={290} r1={290 + 70 * Math.max(0, must)} o={clamp(must)} color="#FFF3C4" />
          {must === 0 && <Tag x={x2 + 340} y={160} w={300} rot={Math.sin(f / 8) * 5} text="4万円台" />}
        </g>
      </Svg>
    </>
  );
};

// ---- 9 ----
const Purchase: React.FC = () => {
  const f = useCurrentFrame();
  const b = useProgress("buy+14", 16, spring), cols = useProgress("colors", 18, spring), best = useProgress("best+34", 18, spring), bl = useProgress("black", 14), open = useProgress("open+16", 34, spring), like = useProgress("like", 14, spring);
  return (
    <>
      <Show from={-20} until="black"><Bg color={OR} /><Svg>
        <Rays x={840} y={400} r0={380} r1={1200} color="#EC7A58" w={60} />
        <Phone x={840} y={400} s={1.3 * Math.max(0, b)} mood="love" rot={Math.sin(f / 4) * 5} />
        {Array.from({ length: 8 }, (_, i) => { const p = clamp((f - 24 - i * 3) / 26); return <g key={i} transform={`translate(${mix(200 + i * 190, 840, p)} ${mix(1000, 400, p)})`} opacity={p > 0 ? 1 - p : 0}><circle r={56} fill={GOLD} stroke={INK} strokeWidth={8} /><T x={0} y={24} s={64}>¥</T></g>; })}
      </Svg></Show>
      <Show from="black" until="open"><Svg>
        <Rays x={840} y={360} r0={325} r1={362 + Math.sin(f / 5) * 8} o={clamp(best)} />
        <Phone x={330} y={380} s={0.95 * Math.max(0, cols) - 0.1 * clamp(best)} back="#E8663A" split="#C94E24" />
        <Phone x={1350} y={380} s={0.95 * Math.max(0, cols) - 0.1 * clamp(best)} back="#F7F5EE" split="#DAD6C8" />
        <Phone x={840} y={380 - 20 * best} s={mix(0.9, 1.05, bl) + 0.15 * best} back="#1A1D25" />
        <T x={330} y={720} s={64} o={clamp(cols)}>オレンジ</T><T x={1350} y={720} s={64} o={clamp(cols)}>白</T><T x={840} y={775} s={72} o={bl}>黒</T>
        <Draw d="M190,448 H470" at="best" dur={20} color={BLUE} width={12} /><Draw d="M1210,448 H1490" at="best" dur={20} color={BLUE} width={12} />
        <Heart x={1060} y={110} s={1.7 * Math.max(0, best)} />
      </Svg></Show>
      <Show from="open"><Svg>
        <Rays x={840} y={300} r0={330} r1={330 + 100 * clamp(open)} o={clamp(open)} />
        <Phone x={840} y={mix(640, 290, open)} s={0.95} back="#1A1D25" rot={Math.sin(f / 10) * 3 * open} />
        <path d="M540,520 H1140 V770 H540 Z" fill="#C9A36A" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><rect x={800} y={520} width={80} height={250} fill="#E5CFA4" />
        <g transform={`translate(${open * 480} ${open * -120}) rotate(${open * 60} 840 490)`}><rect x={510} y={450} width={660} height={80} rx={12} fill="#B58A4E" stroke={INK} strokeWidth={10} /></g>
        {like > 0 && Array.from({ length: 9 }, (_, i) => { const u = ((f * 1.3 + i * 23) % 70) / 70; return <Heart key={i} x={260 + i * 145 + Math.sin(f / 8 + i) * 18} y={700 - u * 700} s={(0.9 + (i % 3) * 0.4) * Math.max(0, like)} o={1 - u} />; })}
      </Svg></Show>
    </>
  );
};

// ---- 10 ----
const Nits: React.FC = () => {
  const f = useCurrentFrame();
  const tapPh = Math.sin(f / 2.6), n1 = useCue("n1"), reach = Math.sin(f / 9) * 0.5 + 0.5, block = useProgress("n3+26", 16), knew = useProgress("knew", 12, spring), noise = useProgress("n4+20", 16);
  const PRINTS: [number, number][] = [[750, 250], [900, 430], [800, 570], [920, 200], [770, 410]];
  return (
    <>
      <Show from={-20} until="n0"><Svg>
        <Phone x={840} y={400} s={1.2} mood="flat" /><g transform={`translate(${840 + Math.sin(f / 11) * 150} ${380 + Math.cos(f / 11) * 120})`}><circle r={130} fill="#BFE0EE88" stroke={INK} strokeWidth={22} /><line x1={96} y1={96} x2={230} y2={230} stroke={INK} strokeWidth={40} strokeLinecap="round" /></g>
      </Svg></Show>
      <Show from="n0" until="n1"><Svg>
        <rect x={100} y={560} width={1480} height={50} rx={10} fill="#9A7B4F" stroke={INK} strokeWidth={8} /><path d="M260,610 V800 M1420,610 V800" stroke={INK} strokeWidth={40} />
        <g transform={`rotate(${mix(-7, 2, (tapPh + 1) / 2)} 560 558)`}><rect x={460} y={470} width={800} height={66} rx={30} fill={INK} /><rect x={520} y={534} width={110} height={26} rx={8} fill="#6B7385" /><rect x={480} y={464} width={760} height={14} rx={7} fill="#8FB4D3" /></g>
        <Finger x={1130} y={430 + tapPh * 34} rot={180} len={900} />
        {tapPh > 0.2 && <g stroke={OR} strokeWidth={16} strokeLinecap="round"><path d="M1290,480 l70,-50 M1310,530 l90,-10 M410,480 l-70,-50 M400,530 l-90,-10" /></g>}
      </Svg></Show>
      <Show from="n1" until="n2"><Svg>
        <Phone x={840} y={400} s={1.45} mood="none" screen="#33476B" />
        {PRINTS.map(([x, y], i) => f > n1 + 8 + i * 9 && <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30 - 40}) scale(1.15)`} stroke="#C9D8EE" strokeWidth={6} fill="none" opacity={0.85}>{[12, 24, 36, 48].map((r) => <ellipse key={r} rx={r * 0.75} ry={r} strokeDasharray={`${r * 3.4} ${r * 0.6}`} />)}</g>)}
        {(() => { const i = Math.min(4, Math.max(0, Math.floor((f - n1 - 4) / 9))); const [x, y] = PRINTS[i]; return <Finger x={x + 50} y={y + 40 + Math.abs(Math.sin(f / 3)) * 50} rot={-20} len={600} w={90} />; })()}
      </Svg></Show>
      <Show from="n2" until="n3"><Svg>
        <Phone x={840} y={380} s={1.5} mood="none"><circle cx={-70} cy={-180} r={26} fill={OR} /><circle cx={-70} cy={-180} r={26 + (f % 30)} fill="none" stroke={OR} strokeWidth={6} opacity={1 - (f % 30) / 30} /></Phone>
        <Finger x={mix(960, 850, reach)} y={mix(480, 330, reach)} rot={-38} len={1000} w={84} />
        <g strokeLinecap="round">{[0, 1, 2].map((i) => <line key={i} x1={560} y1={520 + i * 84} x2={670} y2={520 + i * 84} stroke={SKIN} strokeWidth={72} />)}</g>
        <path d={`M${mix(930, 820, reach)},${mix(450, 310, reach)} L750,140`} stroke={OR} strokeWidth={10} strokeDasharray="6 22" strokeLinecap="round" />
      </Svg></Show>
      <Show from="n3" until="n4"><Svg>
        <Phone x={620} y={400} s={1.1} rot={-90} mood={knew > 0.3 ? "none" : "none"} screen="#27496B" />
        {[0, 1, 2].map((i) => { const u = ((f + i * 16) % 48) / 48, k = 1 - block * 0.75; return <path key={i} d={`M${930 + u * 260 * k},${400 - (70 + u * 170) * k} Q${990 + u * 360 * k},400 ${930 + u * 260 * k},${400 + (70 + u * 170) * k}`} stroke={block > 0.5 ? GRAY : OR} strokeWidth={18} fill="none" strokeLinecap="round" opacity={1 - u} />; })}
        <Finger x={900} y={mix(800, 340, block)} len={900} w={120} />
        <T x={570} y={430} s={mix(90, 64, block)} c="#fff" o={1 - clamp(knew)}>♪</T>
        <g transform={`translate(1380 400) scale(${Math.max(0, knew)})`}><circle r={150} fill={SKIN} stroke={INK} strokeWidth={10} /><g transform="scale(1.6)"><Face mood="sleepy" /></g><path d="M-190,130 l-60,-60 M190,130 l60,-60" stroke={SKIN} strokeWidth={44} strokeLinecap="round" /></g>
      </Svg></Show>
      <Show from="n4"><Svg>
        <Phone x={420} y={340} s={1.2} mood="none"><circle cx={0} cy={231} r={6} fill="#8B93A5" /></Phone>
        <Finger x={440 + Math.sin(f / 2) * 16 * noise} y={mix(900, 620, noise)} len={400} w={90} />
        <path d={Array.from({ length: 80 }, (_, i) => `${i ? "L" : "M"}${680 + i * 11.5},${380 + Math.sin(i * 0.5 + f / 4) * 40 * (1 - noise) + (Math.sin(i * 78.233 + Math.floor(f / 2) * 7.7) * 220 * Math.sin((i / 79) * Math.PI)) * noise}`).join(" ")} stroke={noise > 0.4 ? OR : BLUE} strokeWidth={9} fill="none" strokeLinejoin="round" />
      </Svg></Show>
    </>
  );
};

// ---- 11 ----
const Ending: React.FC = () => {
  const f = useCurrentFrame();
  const ok = useProgress("fine+20", 18, spring), off = useProgress("naked", 24), happy = useProgress("happy", 24, spring), three = useProgress("three", 18, spring), fly = useProgress("three+60", 40, spring), buy = useProgress("buy", 12, spring);
  const meter = 0.55 + 0.15 * off + 0.3 * happy;
  return (
    <>
      <Show from={-20} until="three">
        {happy > 0 && <Svg><Confetti /></Svg>}
        <Svg>
          <Rays x={700} y={400} r0={370} r1={370 + (50 + 60 * Math.max(0, happy)) + Math.sin(f / 5) * 16} o={useProgress("design", 14)} />
          <Phone x={700} y={400 - Math.abs(Math.sin(f / 7)) * 30 * clamp(happy)} s={1.2} mood={happy > 0.2 ? "love" : "smile"} casing={0} />
          <g transform={`translate(${700 + off * -800} ${400 + off * 300}) rotate(${-off * 100})`} opacity={useProgress("design", 14) * (1 - off) * 0.9}><rect x={-168} y={-312} width={336} height={624} rx={50} fill="none" stroke={CASE} strokeWidth={40} /></g>
          <g transform={`translate(1000 620) scale(${Math.max(0, ok)})`}><circle r={100} fill="#3FA36F" stroke="#fff" strokeWidth={10} /><path d="M-45,0 l32,36 l60,-72" stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
          <Meter x={1420} y={90} v={meter} label="満足" />
        </Svg>
      </Show>
      <Show from="three" until="buy"><Bg color="#1B2233" /><Svg>
        <g transform={`translate(840 400) scale(${Math.max(0, three)})`}>
          <rect x={-168} y={-336} width={336} height={672} rx={50} fill="#2B3550" stroke="#fff" strokeWidth={8} strokeDasharray="30 22" strokeDashoffset={f * 2} />
          <T x={0} y={120} s={320} c="#fff">3</T>
        </g>
        <g transform={`translate(${840 + fly * 420} ${400 - fly * 20 + Math.sin(f / 9) * 14 * fly}) rotate(${fly * 12}) scale(${fly > 0 ? 1 : 0})`}><Plate c={OR} /></g>
      </Svg></Show>
      <Show from="buy"><Bg color={OR} /><Svg>
        <Rays x={840} y={390} r0={420} r1={1300} color="#EC7A58" w={70} />
        <circle cx={840} cy={390} r={Math.max(0, buy) * 350} fill={CARD} />
        <g transform={`translate(840 390) scale(${Math.max(0.01, mix(2.2, 1, buy))})`}><T x={0} y={165} s={460} c={OR}>即</T></g>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${[130, 340, 1340, 1550][i]} ${[230, 620, 620, 230][i] - Math.abs(Math.sin(f / 7 + i)) * 80})`}><circle r={72} fill={GOLD} stroke={INK} strokeWidth={8} /><T x={0} y={30} s={84}>¥</T></g>)}
      </Svg></Show>
    </>
  );
};

export default { scenes: { bought: Bought, case: CaseScene, history: History, appear: AppearScene, spec: Spec, cover: Cover, naked: Naked, courage: Courage, purchase: Purchase, nits: Nits, ending: Ending } } satisfies VideoDef;
