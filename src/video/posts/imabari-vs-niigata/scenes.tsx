import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Draw, Svg, useCue, useProgress } from "../../kit";
import { Ball, Bg, Cloud, DrawPass, Face, Fig, GK, GRASS, INK, Man, NIGHT, Net, OPP, PAPER, Pitch, Pop, Rays, Saves, Shot, Shutout, Star, Txt, US, Win, X, clamp01, mix, spring, titleCard, withCuts } from "../../football";

const CH: [number, number][] = [[420, 560], [760, 200], [1130, 600], [1400, 330], [1665, 390]];
const M4a: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCue("chain"), T = [c + 30, c + 50, c + 72, c + 94, c + 108];
  const bx = X(f, T, CH.map((p) => p[0])), by = X(f, T, CH.map((p) => p[1]));
  const ono = X(f, [T[0] + 6, T[3]], [0, 1]), goal = clamp01((f - T[4]) / 14);
  const d = useProgress("drib+8", 66, Easing.linear), dx = mix(150, 1360, d), dy = 390 + Math.sin(d * Math.PI * 4) * 190 * (1 - d * 0.4);
  const k = useProgress("kicker", 26), sul = useProgress("pout", 12);
  return (
    <>
      <Shot at={-10} until="chain"><Bg color={PAPER} /><Svg><Win x={840} y={390} r={290} />{[0, 1, 2].map((i) => { const a = f / 22 + i * 2.1; return <Cloud key={i} x={840 + Math.cos(a) * 340} y={420 + Math.sin(a) * 130} f={f} s={1} opacity={0.85} />; })}</Svg></Shot>
      <Shot at="chain" until="drib"><Pitch /><Svg>
        {CH.slice(0, 4).map((p, i) => { const q = clamp01((f - T[i]) / (T[i + 1] - T[i])); return q > 0 && <line key={i} x1={p[0]} y1={p[1]} x2={mix(p[0], CH[i + 1][0], q)} y2={mix(p[1], CH[i + 1][1], q)} stroke={GK} strokeWidth={14} strokeLinecap="round" />; })}
        {[[600, 400], [960, 380], [1260, 480], [1500, 530]].map(([x, y], i) => <Man key={i} x={x + Math.sin(f / 12 + i) * 10} y={y} r={44} color={OPP} />)}
        <Man x={CH[1][0]} y={CH[1][1] - 20} r={86} name="島村" /><Man x={CH[2][0]} y={CH[2][1] + 20} r={86} name="藤原" />
        <Man x={mix(CH[0][0] - 60, CH[3][0] - 70, ono)} y={mix(CH[0][1], CH[3][1] - 50, ono)} r={86} name="小野" />
        <Ball x={bx} y={by} r={36} rot={bx} />
        {goal > 0 && <Rays x={1640} y={390} r0={70} r1={70 + goal * 130} color={GK} n={14} opacity={1} />}
      </Svg></Shot>
      <Shot at="drib" until="kicker"><Pitch /><Svg>
        {[[400, 340], [700, 450], [1000, 330], [1270, 460]].map(([x, y], i) => <Man key={i} x={x} y={y + Math.sin(f / 9 + i) * 10} r={56} color={OPP} />)}
        <path d={Array.from({ length: Math.ceil(d * 100) + 1 }, (_, i) => { const u = Math.min(d, i / 100); return `${i ? "L" : "M"}${mix(150, 1360, u)},${390 + Math.sin(u * Math.PI * 4) * 190 * (1 - u * 0.4)}`; }).join(" ")} stroke={GK} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Man x={dx + 90} y={dy} r={92} name="落合" /><Ball x={dx + 200} y={dy + 30} r={34} rot={dx} />
        <Pop at="drib+78" x={1560} y={160}><rect x={-130} y={-90} width={260} height={180} rx={24} fill="#FFFDF7" /><Txt y={46} s={130} c={US}>PK</Txt></Pop>
      </Svg></Shot>
      <Shot at="kicker" until="pout"><Bg color={GRASS} /><Bg color={`linear-gradient(${NIGHT} 0 70%, transparent 70%)`} /><Svg><Net /><Ball x={840} y={740} r={44} /><Fig x={mix(-60, 640, k)} y={770} name="藤原" s={1.3} stride={30 + Math.sin(f / 3) * 30 * (1 - k)} /><Fig x={1420} y={750} name="落合" />
        <Pop at="kicker+22" x={640} y={210}><Txt s={150} c="#fff">！？</Txt></Pop></Svg></Shot>
      <Shot at="pout"><Bg color="#F2C9B8" /><Svg>
        <rect x={570} y={600} width={540} height={500} rx={120} fill={US} />
        <g transform={`rotate(${-6 + Math.sin(f / 12) * 3} 840 420)`}><Face x={840} y={370} r={mix(250, 300, sul)} eyes="M-70,-48 l46,14 M70,-48 l-46,14 M-34,-14 v12 M58,-14 v12" mouth="M-14,48 q14,-18 28,0"><circle cx={-62} cy={38} r={24} fill="#F0A08A" opacity={0.8} /><circle cx={62} cy={38} r={24} fill="#F0A08A" opacity={0.8} /></Face></g>
        <Txt x={840} y={765} s={96} c="#fff">落合</Txt>
        {[0, 1].map((i) => { const u = ((f + i * 18) % 36) / 36; return <g key={i} transform={`translate(${1210 + u * 160} ${290 - u * 120}) scale(${0.5 + u})`} opacity={1 - u}><Cloud x={0} y={0} f={f} s={0.35} color="#fff" /></g>; })}
      </Svg></Shot>
    </>
  );
};

const M4b: React.FC = () => {
  const f = useCurrentFrame();
  const PER = 24, n = Math.max(0, f - 12), joy = useProgress("joy", 18, spring), fog = useProgress("fog", 24), all = useCue("all"), cover = useProgress("all", 26);
  return (
    <>
      <Shot at={-10} until="joy"><Pitch /><Svg>
        {[0, 1].map((k) => { const m = n + k * 12, i = Math.floor(m / PER), u = (m % PER) / PER, top = (i + k) % 2 === 0, sx = 620, sy = top ? 40 : 740, hx = 1180, hy = top ? 300 : 500, a = clamp01(u / 0.5), b = clamp01((u - 0.5) / 0.5);
          return <g key={k}><Ball x={u < 0.5 ? mix(sx, hx, a) : mix(hx, 500, b)} y={u < 0.5 ? mix(sy, hy, a) : mix(hy, top ? 260 : 540, b)} r={38} rot={m * 20} opacity={1 - b * 0.6} />{b > 0 && <Rays x={hx} y={hy} r0={40 + b * 40} r1={80 + b * 80} color={GK} n={10} opacity={1 - b} />}</g>; })}
        <Man x={620} y={40} r={56} color={OPP} /><Man x={620} y={740} r={56} color={OPP} />
        <Man x={1350} y={400 + Math.sin(f / 3.8) * 16} r={210} name="ゲリア" />
        <rect x={1640} y={250} width={40} height={280} fill="#fff" />
      </Svg></Shot>
      <Shot at="joy"><Bg color={PAPER} /><Svg>
        <g transform={`translate(${mix(620, 500, fog)} 400) scale(${Math.max(0, joy)})`}><Rays x={0} y={0} r0={270} r1={320 + Math.sin(f / 5) * 20} color={GK} n={18} w={16} rot={f * 0.5} /><circle r={240} fill={US} /><Txt y={40} s={110} c="#fff">連勝</Txt></g>
        <g opacity={fog}><Cloud x={mix(1600, 1120, fog)} y={400} f={f} s={1.5} /><Txt x={mix(1600, 1130, fog)} y={435} s={90} c="#fff">もやもや</Txt></g>
        {cover > 0 && <g><circle cx={660} cy={400} r={cover * 1700} fill={US} />{Array.from({ length: 10 }, (_, i) => { const p = clamp01((f - all - 14 - i * 5) / 8); return <Win key={i} x={200 + (i % 5) * 320} y={220 + Math.floor(i / 5) * 350} r={125} k={p > 0 ? mix(2, 1, p) : 0} opacity={p} />; })}</g>}
      </Svg></Shot>
    </>
  );
};

const Ono: React.FC = () => <DrawPass name="小野" />;
const Shape: React.FC = () => {
  const f = useCurrentFrame(), no = useProgress("team2", 40), P: [number, number][] = [[260, 600], [560, 220], [880, 560], [1180, 240], [1480, 400]];
  return <><Bg color="#24466B" /><Svg><g opacity={1 - no * 0.85}><polyline points={P.map((p) => p.join(",")).join(" ")} fill="none" stroke="#fff" strokeWidth={12} strokeDasharray="30 20" strokeDashoffset={-f * 2} />{P.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={84} fill="#24466B" stroke="#FF7A4D" strokeWidth={14} />)}</g>{no > 0.3 && <Face x={840} y={390} r={190} eyes="M-60,-25 h36 M24,-25 h36" mouth="M-30,48 h60" />}</Svg></>;
};
const Rule: React.FC = () => {
  const p = useProgress("rule2+90", 14, spring), b = useProgress("rule2", 12);
  return <><Bg color={PAPER} /><Svg><path d="M840,60 Q480,-20 180,60 V760 Q480,680 840,760 Q1200,680 1500,760 V60 Q1200,-20 840,60 Z" fill="#FFFDF7" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><path d="M840,60 V760" stroke={INK} strokeWidth={8} /><g opacity={b}><Txt x={510} y={180} s={96} c={OPP}>戦術</Txt>{[0, 1, 2, 3].map((i) => <line key={i} x1={290} x2={730} y1={290 + i * 100} y2={290 + i * 100} stroke="#E0DACA" strokeWidth={8} strokeDasharray="14 16" />)}</g><g opacity={b}><Txt x={1170} y={180} s={96} c={US}>PK</Txt></g><g transform={`translate(1170 450) scale(${Math.max(0, p)}) rotate(-8)`}><Man x={0} y={0} r={170} name="藤原" /></g></Svg></>;
};
const Fine: React.FC = () => <Star name="藤原" />;
const Foul: React.FC = () => {
  const f = useCurrentFrame(), s = useCue("foul"), r = useProgress("rough", 12);
  return <><Pitch /><Svg>{["森", "島村", "笠井"].map((n, i) => { const p = spring(clamp01((f - s - 24 - i * 18) / 14)); return <g key={n} transform={`translate(${340 + i * 500} ${440 + r * Math.sin(f / 2 + i) * 16}) scale(${Math.max(0, p)}) rotate(${r * Math.sin(f / 3 + i * 2) * 14})`}><Man x={0} y={0} r={170} name={n} />{[0, 1, 2].map((k) => { const q = ((f + k * 10 + i * 6) % 30) / 30; return <path key={k} d={`M${-70 + k * 70},${-220 - q * 70} l0,-70`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={1 - q} />; })}</g>; })}</Svg></>;
};
const CardQ: React.FC = () => { const f = useCurrentFrame(), no = useProgress("stop", 12); return <><Bg color="#C9E0CC" /><Svg><Man x={520} y={400} r={220} name="モラエス" /><g transform={`translate(1200 390) rotate(${8 + Math.sin(f / 4) * 6})`}><rect x={-190} y={-270} width={380} height={540} rx={24} fill="#FFFDF7" stroke={INK} strokeWidth={12} /><Txt y={110} s={300} c={US}>？</Txt></g>{no > 0 && <Draw d="M960,120 L1440,660 M1440,120 L960,660" at="stop" dur={18} color={OPP} width={30} />}</Svg></>; };

export default {
  scenes: {
    title: titleCard(4, "今治", "新潟"),
    m4a: withCuts(M4a, [["ono", "team", Ono], ["team", "drib", Shape], ["rule", "fine", Rule], ["fine", "pout", Fine]]),
    m4n: withCuts(null, [[-10, "card", Foul], ["card", "zero", CardQ], ["zero", "zero2", Saves], ["zero2", undefined, Shutout]]),
    m4b: M4b,
  },
} satisfies VideoDef;
