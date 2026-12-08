// サッカーの動画で使う部品
import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Appear, type At, Heading, Svg, useCue, useProgress } from "./kit";

// 味方=オレンジ / 相手=青 / バウマン=黄 を通しで使う
export const US = "#E0502B", OPP = "#2B6C8F", GK = "#E5A823", INK = "#20242E", NIGHT = "#1B2233", GRASS = "#4F8A5B", GRASS2 = "#578F62", GRAY = "#9A9A94";
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const spring = Easing.out(Easing.back(1.7));

export const Bg: React.FC<{ color: string; opacity?: number }> = ({ color, opacity = 1 }) => (
  <div style={{ position: "absolute", left: -120, top: -80, width: 1920, height: 1080, background: color, opacity }} />
);

export const Pitch: React.FC = () => (
  <>
    <Bg color={`repeating-linear-gradient(90deg, ${GRASS} 0 160px, ${GRASS2} 160px 320px)`} />
    <Svg>
      <g stroke="#fff" strokeWidth={6} fill="none" opacity={0.55}>
        <rect x={0} y={0} width={1680} height={780} />
        <line x1={840} y1={0} x2={840} y2={780} />
        <circle cx={840} cy={390} r={130} />
        <rect x={0} y={170} width={240} height={440} />
        <rect x={1440} y={170} width={240} height={440} />
      </g>
    </Svg>
  </>
);

export const Ball: React.FC<{ x: number; y: number; r?: number; rot?: number; opacity?: number }> = ({ x, y, r = 24, rot = 0, opacity = 1 }) => {
  const pt = (i: number, k: number) => { const a = ((i * 72 - 90) * Math.PI) / 180; return `${Math.cos(a) * r * k},${Math.sin(a) * r * k}`; };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
      <circle r={r} fill="#fff" stroke={INK} strokeWidth={Math.max(3, r * 0.08)} />
      <polygon points={[0, 1, 2, 3, 4].map((i) => pt(i, 0.4)).join(" ")} fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${pt(i, 0.4)} L${pt(i, 0.95)}`} stroke={INK} strokeWidth={Math.max(3, r * 0.08)} />)}
    </g>
  );
};

export const Man: React.FC<{ x: number; y: number; name?: string; color?: string; r?: number; opacity?: number; dark?: boolean }> = ({ x, y, name, color = US, r = 34, opacity = 1, dark }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <circle r={r} fill={color} stroke="#fff" strokeWidth={6} />
    {name && <text y={r * 0.17} fontSize={r * (name.length > 3 ? 0.42 : name.length > 2 ? 0.5 : 0.6)} fontWeight={900} textAnchor="middle" fill={dark ? INK : "#fff"}>{name}</text>}
  </g>
);

export const Rays: React.FC<{ x: number; y: number; r0: number; r1: number; color: string; n?: number; w?: number; rot?: number; opacity?: number }> = ({ x, y, r0, r1, color, n = 16, w = 12, rot = 0, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity} stroke={color} strokeWidth={w} strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} />; })}
  </g>
);

export const Net: React.FC = () => (
  <g>
    <g stroke="#fff" strokeWidth={3} opacity={0.35}>
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={240 + i * 60} y1={60} x2={240 + i * 60} y2={700} />)}
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={240} y1={100 + i * 60} x2={1440} y2={100 + i * 60} />)}
    </g>
    <path d="M240,700 V60 H1440 V700" fill="none" stroke="#fff" strokeWidth={22} strokeLinejoin="round" />
  </g>
);
export const Keeper: React.FC<{ x: number; y: number; tilt?: number; up?: number; mouth?: string }> = ({ x, y, tilt = 0, up = 0, mouth = "M-24,-100 q24,18 48,0" }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${s * 36},110 L${s * 60},240`} stroke={INK} strokeWidth={44} strokeLinecap="round" />
        <path d={`M${s * 70},-40 L${s * mix(170, 120, up)},${mix(-110, -220, up)}`} stroke={GK} strokeWidth={44} strokeLinecap="round" />
        <circle cx={s * mix(180, 124, up)} cy={mix(-120, -240, up)} r={40} fill="#fff" stroke={INK} strokeWidth={6} />
      </g>
    ))}
    <rect x={-100} y={-70} width={200} height={210} rx={44} fill={GK} />
    <circle cy={-130} r={68} fill="#FFDFA8" stroke={INK} strokeWidth={6} />
    <path d={`M-30,-140 v10 M30,-140 v10 ${mouth}`} stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
    <text y={55} fontSize={44} fontWeight={900} textAnchor="middle" fill={INK}>バウマン</text>
  </g>
);

export const LB = "#6FA9CE", SKIN = "#FFDFA8", PAPER = "#F3EFE4";

/** 顔 */
export const Face: React.FC<{ x: number; y: number; r: number; eyes?: string; mouth: string; children?: React.ReactNode }> = ({ x, y, r, eyes = "M-40,-25 v20 M40,-25 v20", mouth, children }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r={100} fill={SKIN} stroke={INK} strokeWidth={5} />
    <path d={`${eyes} ${mouth}`} stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {children}
  </g>
);

/** 横から見た選手。足元が (x,y) */
export const Fig: React.FC<{ x: number; y: number; name?: string; color?: string; s?: number; rot?: number; stride?: number }> = ({ x, y, name, color = US, s = 1, rot = 0, stride = 30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M-20,-110 L${-stride},-12 M20,-110 L${stride},-12`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <rect x={-72} y={-260} width={144} height={170} rx={34} fill={color} />
    <circle cy={-315} r={54} fill={SKIN} stroke={INK} strokeWidth={6} />
    {name && <text y={-160} fontSize={name.length > 3 ? 34 : 46} fontWeight={900} textAnchor="middle" fill="#fff">{name}</text>}
  </g>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; f: number; color?: string; opacity?: number }> = ({ x, y, s = 1, f, color = "#8C8F98", opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={opacity}>
    {[[-150, 20, 90], [-60, -50, 110], [70, -40, 120], [160, 30, 85], [0, 50, 120]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(f / 14 + i * 2) * 14} cy={cy + Math.cos(f / 17 + i) * 10} r={r} />)}
  </g>
);

export const Confetti: React.FC<{ f: number; gray?: boolean }> = ({ f, gray }) => (
  <g>{Array.from({ length: 50 }, (_, i) => <rect key={i} x={((i * 197) % 1900) - 110 + Math.sin(f / 12 + i) * 24} y={((i * 131 + f * (5 + (i % 4))) % 1150) - 110} width={24} height={15} fill={gray ? GRAY : [US, GK, "#fff", LB][i % 4]} />)}</g>
);

export const Win: React.FC<{ x: number; y: number; r: number; k?: number; opacity?: number; ch?: string; color?: string }> = ({ x, y, r, k = 1, opacity = 1, ch = "勝", color = US }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={opacity}>
    <circle r={r} fill="#FFFDF7" stroke={color} strokeWidth={r * 0.09} />
    <text y={r * 0.42} fontSize={r * 1.15} fontWeight={900} textAnchor="middle" fill={color}>{ch}</text>
  </g>
);

export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
export const X = (f: number, ks: number[], vs: number[], easing = Easing.inOut(Easing.quad)) => interpolate(f, ks, vs, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** cue から cue まで見せる1カット */
export const Shot: React.FC<{ at: At; until?: At; children: React.ReactNode }> = ({ at, until, children }) => {
  const p = useProgress(at, 8), q = useProgress(until ?? 1e9, 8);
  if (p === 0 || q === 1) return null;
  return <div style={{ position: "absolute", inset: 0, opacity: p }}>{children}</div>;
};
export const Pop: React.FC<{ at: At; x: number; y: number; children: React.ReactNode }> = ({ at, x, y, children }) => {
  const p = useProgress(at, 16, spring);
  return p === 0 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}>{children}</g>;
};
export const Txt: React.FC<{ x?: number; y?: number; s: number; c?: string; children: React.ReactNode }> = ({ x = 0, y = 0, s, c = INK, children }) => <text x={x} y={y} fontSize={s} fontWeight={900} textAnchor="middle" fill={c}>{children}</text>;

export const Rain: React.FC<{ f: number }> = ({ f }) => <g>{Array.from({ length: 40 }, (_, i) => { const y = ((i * 137 + f * (20 + (i % 5) * 3)) % 1150) - 100, x = ((i * 211) % 1960) - 130; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 60} stroke="#7F9CC4" strokeWidth={5} opacity={0.5} strokeLinecap="round" />; })}</g>;

// ---- カット（Shot の中身）と、シーンへの差し込み ----
/** シーン C の上に、cue から cue までのカットを重ねる */
export const withCuts = (C: React.FC | null, cuts: [At, At | undefined, React.FC][]): React.FC => () => (
  <>{C && <C />}{cuts.map(([at, until, Cut], i) => <Shot key={i} at={at} until={until}><Cut /></Shot>)}</>
);

/** 対戦カードの題字 */
export const titleCard = (n: number, home: string, away: string): React.FC => () => {
  const f = useCurrentFrame();
  const name = (s: string) => <span style={{ color: s === "新潟" ? "#FF7A4D" : LB }}>{s}</span>;
  return (
    <>
      <Bg color={NIGHT} />
      <Svg><Rays x={840} y={330} r0={300} r1={1300} color="#222B40" n={24} w={50} rot={f * 0.3} /><line x1={-120} x2={1800} y1={750} y2={750} stroke="#55607A" strokeWidth={8} /><Ball x={-220 + f * 13} y={685 - Math.abs(Math.sin(f / 14)) * 90} r={62} rot={f * 9} /></Svg>
      <Appear at={4} style={{ position: "absolute", left: 0, top: 20, width: 1680, textAlign: "center" }}><div style={{ fontSize: 52, fontWeight: 700, color: "#fff" }}>明治安田Ｊ２・Ｊ３百年構想リーグ</div><Heading size={100} style={{ color: GK }}>第{n}節</Heading></Appear>
      <Appear at={10} kind="pop" style={{ position: "absolute", left: 0, top: 260, width: 1680, textAlign: "center" }}><Heading size={230}>{name(home)}<span style={{ fontSize: 100, color: "#fff", margin: "0 50px" }}>vs</span>{name(away)}</Heading></Appear>
    </>
  );
};

export const GoalBg: React.FC = () => <><Bg color={GRASS} /><Bg color={`linear-gradient(${NIGHT} 0 70%, transparent 70%)`} /></>;

/** ロングボールを跳ね返される。second: こぼれ球も相手に拾われる */
export const LongBall: React.FC<{ second?: boolean }> = ({ second }) => {
  const f = useCurrentFrame(), u = (f % 74) / 74, out = clamp01(u / 0.5), bk = clamp01((u - 0.5) / 0.4), jump = Math.sin(Math.PI * clamp01((u - 0.28) / 0.44));
  return <><Bg color="#A9CDE6" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} />
    <path d="M280,600 Q720,-340 1160,250" stroke="#fff" strokeWidth={8} strokeDasharray="6 22" strokeLinecap="round" fill="none" />
    <Fig x={200} y={720} stride={30 + Math.sin(Math.min(1, u * 8) * Math.PI) * 40} /><Fig x={1080} y={720 - jump * 60} name="若月" /><Fig x={1270} y={720 - jump * 100} name="相手" color={OPP} s={1.3} />
    {second && <><Fig x={480 - bk * 20} y={720} stride={60} rot={-8} /><Fig x={mix(860, 700, bk)} y={720} color={OPP} stride={50} /></>}
    <Ball x={u < 0.5 ? mix(260, 1200, out) : mix(1200, 640, bk)} y={u < 0.5 ? mix(660, 170, out) - Math.sin(out * Math.PI) * 330 : mix(170, 690, bk * bk)} r={42} rot={f * 9 * (u < 0.5 ? 1 : -1)} />
  </Svg></>;
};

/** バウマンの連続セーブ */
export const Saves: React.FC = () => {
  const f = useCurrentFrame(), PER = 26, shot = Math.floor(f / PER), u = (f % PER) / PER, side = shot % 2 ? 1 : -1, tx = 840 + side * 400, reach = Math.sin(Math.PI * Math.min(1, u * 1.15)), hit = Math.min(1, u / 0.45), off = Math.max(0, (u - 0.45) / 0.55);
  return <><GoalBg /><Svg><Net /><Keeper x={840 + side * 160 * reach} y={460 - 30 * reach} tilt={side * 34 * reach} />
    <Ball x={off ? tx + side * off * 620 : mix(840, tx, hit)} y={off ? 425 - off * 420 : mix(1050, 425, hit)} r={off ? 46 + off * 30 : mix(100, 46, hit)} rot={f * 20} />{off > 0 && <Rays x={tx} y={425} r0={50 + off * 60} r1={100 + off * 90} color={GK} n={10} opacity={1 - off} />}
  </Svg></>;
};

/** 選手ひとりの大写し */
export const Star: React.FC<{ name: string; color?: string; mood?: "good" | "bad" }> = ({ name, color = US, mood = "good" }) => {
  const f = useCurrentFrame();
  return mood === "good"
    ? <><Pitch /><Svg><Rays x={840} y={390} r0={270} r1={350 + Math.sin(f / 5) * 25} color={GK} n={20} w={18} rot={f * 0.5} /><Man x={840} y={390} r={235} name={name} color={color} /></Svg></>
    : <><Bg color={NIGHT} /><Svg><Rain f={f} /><Man x={840} y={420 + Math.sin(f / 16) * 12} r={215} name={name} color="#8A6A60" /></Svg></>;
};

/** 神 */
export const God: React.FC = () => {
  const f = useCurrentFrame();
  return <><Bg color={`radial-gradient(#FFF3CC, ${GK})`} /><Svg><Rays x={840} y={400} r0={300} r1={1300} color="#FFF8E0" n={22} w={50} rot={f * 0.5} opacity={0.8} /><g transform={`translate(840 ${450 + Math.sin(f / 10) * 18}) scale(1.35)`}><Keeper x={0} y={0} up={0.5 + 0.5 * Math.sin(f / 10)} /><ellipse cy={-235} rx={90} ry={22} fill="none" stroke={US} strokeWidth={14} /></g></Svg></>;
};

/** チーム全体は互角、要所の「個」だけ突き抜ける */
export const Quality: React.FC<{ at: At; opp?: boolean }> = ({ at, opp }) => {
  const f = useCurrentFrame(), p = useProgress(at, 34, spring), c = opp ? OPP : US, hit = opp ? [2] : [1, 4];
  return <><Bg color={PAPER} /><Svg><line x1={120} x2={1560} y1={720} y2={720} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5].map((i) => { const r = 84 + (hit.includes(i) ? 110 * p : 0), x = 220 + i * 248, y = 720 - r - Math.abs(Math.sin(f / 9 + i)) * 24; return <g key={i}>{hit.includes(i) && p > 0.1 && <Rays x={x} y={y} r0={r + 25} r1={r + 70} color={GK} n={16} w={14} rot={f * 0.5} />}<Man x={x} y={y} r={r} color={hit.includes(i) ? c : GRAY} name={hit.includes(i) && p > 0.1 ? "個" : undefined} /></g>; })}
  </Svg></>;
};

/** スタメン。names は注目の2人、q なら全員？ */
export const Lineup: React.FC<{ at: At; names?: string[] }> = ({ at, names = [] }) => {
  const f = useCurrentFrame(), s = useCue(at), P: [number, number][] = [[110, 390], [400, 120], [400, 300], [400, 480], [400, 660], [760, 240], [760, 540], [1110, 130], [1110, 650], [1250, 390], [1500, 390]], idx = [9, 8];
  return <><Pitch /><Svg>{P.map(([x, y], i) => { const k = names.length ? idx.indexOf(i) : -1, p = spring(clamp01((f - s - (k >= 0 ? 20 + k * 14 : i * 4)) / 14)); return k >= 0
    ? <g key={i} transform={`translate(${x} ${y}) scale(${Math.max(0, p)})`}><Rays x={0} y={0} r0={115} r1={150} color={GK} rot={f} /><Man x={0} y={0} r={96} name={names[k]} /></g>
    : names.length ? <Man key={i} x={x} y={y} r={50} /> : <g key={i} transform={`translate(${x} ${y}) scale(${Math.max(0, p)})`}><circle r={66} fill="#ffffff22" stroke="#fff" strokeWidth={7} strokeDasharray="22 16" strokeDashoffset={f} /><Txt y={28} s={80} c="#fff">？</Txt></g>; })}</Svg></>;
};

/** name が縦パスを引き出す */
export const DrawPass: React.FC<{ name: string; drop?: boolean; alone?: boolean }> = ({ name, drop, alone }) => {
  const f = useCurrentFrame(), u = (f % 80) / 80, a = clamp01(u / 0.4), b = clamp01((u - 0.5) / 0.4), x = drop ? mix(1200, 760, Easing.out(Easing.quad)(a)) : 1000, y = drop ? mix(260, 390, a) : mix(250, 420, a), gray = alone ? GRAY : US;
  return <><Pitch />{alone && <Bg color={NIGHT} opacity={0.6} />}<Svg>
    {alone && <circle cx={x} cy={y} r={200} fill="#fff" opacity={0.18} />}
    <Man x={330} y={420} r={54} color={gray} />{[[560, 120], [560, 670], [1330, 130], [1390, 620]].map(([p, q], i) => <Man key={i} x={p} y={q + Math.sin(f / 14 + i) * 10} r={54} color={gray} />)}{[[820, 250], [850, 590], [1150, 470]].map(([p, q], i) => <Man key={i} x={p} y={q} r={46} color={OPP} opacity={alone ? 0.5 : 1} />)}
    {a > 0 && <line x1={390} y1={420} x2={mix(390, x - 100, a)} y2={mix(420, y + 20, a)} stroke={GK} strokeWidth={14} strokeLinecap="round" />}
    <Man x={x} y={y} r={100} name={name} /><Ball x={b > 0 ? mix(x - 110, 1330, b) : mix(400, x - 110, a)} y={b > 0 ? mix(y + 20, 190, b) : mix(420, y + 20, a)} r={34} rot={f * 10} />
  </Svg></>;
};

export const Onward: React.FC = () => {
  const f = useCurrentFrame();
  return <><Bg color={US} /><Svg><Rays x={840} y={400} r0={360} r1={1300} color="#EC7A58" n={20} w={70} rot={f * 0.8} /><Ball x={840} y={400 - Math.abs(Math.sin(f / 9)) * 80} r={230} rot={f * 4} /></Svg></>;
};

export const Shutout: React.FC = () => {
  const f = useCurrentFrame();
  return <><Bg color={NIGHT} /><Svg><Rays x={840} y={380} r0={380} r1={1200} color="#2B3550" n={24} w={50} rot={f * 0.3} /><path d="M840,0 L1160,100 V400 Q1140,640 840,780 Q540,640 520,400 V100 Z" fill={GK} transform={`translate(840 390) scale(${1 + Math.sin(f / 8) * 0.03}) translate(-840 -390)`} /><Txt x={840} y={540} s={440}>0</Txt></Svg></>;
};
