import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Svg, useCue, useProgress } from "../../kit";
import { Ball, Bg, Cloud, Confetti, Face, Fig, GK, GRASS, GoalBg, INK, LB, LongBall, Man, NIGHT, Net, OPP, PAPER, Pop, Quality, Rays, Saves, Shot, Txt, US, Win, X, clamp01, mix, spring, titleCard, withCuts } from "../../football";

const M3a: React.FC = () => {
  const f = useCurrentFrame();
  const but = useProgress("but+20", 20), st = useProgress("style", 50), keep = useProgress("keep", 70, Easing.inOut(Easing.quad)), hidden = useProgress("hidden", 30);
  const tipX = mix(mix(-100, 420, st), 1560, keep);
  return (
    <>
      <Shot at={-10} until="style"><Bg color={NIGHT} /><Svg>
        <Confetti f={f} gray={but > 0.5} />
        <rect x={290} y={70} width={1100} height={480} rx={40} fill="#0E1322" stroke="#55607A" strokeWidth={12} />
        <Pop at={8} x={540} y={310}><Txt y={145} s={400} c="#FF7A4D">3</Txt></Pop><Txt x={840} y={380} s={200} c="#fff">-</Txt><Pop at={14} x={1140} y={310}><Txt y={145} s={400} c={LB}>0</Txt></Pop>
        <g opacity={but} transform={`translate(0 ${mix(200, 0, but)})`}><Face x={840} y={620} r={170} mouth="M-45,45 q22,-20 45,0 q22,20 45,0" eyes="M-60,-25 h36 M24,-25 h36" /></g>
      </Svg></Shot>
      <Shot at="style" until="fog"><Bg color={PAPER} /><Svg>
        {[620, 940, 1260].map((x, i) => { const hit = clamp01((tipX - x) / 60); return <g key={i}>{[0, 1].map((k) => <rect key={k} x={x - 45} y={k ? mix(400, 480, hit) : mix(60, -20, hit)} width={90} height={340} fill="#8A8678" transform={`rotate(${(k ? 1 : -1) * hit * -6} ${x} 400)`} />)}</g>; })}
        <path d={`M-140,330 H${tipX - 120} V240 L${tipX + 60},400 L${tipX - 120},560 V470 H-140 Z`} fill={US} />
        <g opacity={keep}><Txt x={Math.min(tipX - 360, 700)} y={435} s={100} c="#fff">スタイル</Txt></g>
      </Svg></Shot>
      <Shot at="fog" until="normal"><Bg color="#C6D6CB" /><Svg>
        <g transform={`translate(${Math.sin(f / 20) * 40} 0)`}><rect x={-200} y={560} width={2100} height={500} fill={GRASS} /><g opacity={1 - hidden * 0.9}><Txt x={840} y={440} s={150} c={US}>スタイル</Txt></g></g>
        {[0, 1, 2, 3, 4, 5].map((i) => <Cloud key={i} x={((i * 390 + f * (2 + (i % 2))) % 2200) - 250} y={230 + (i % 3) * 180} s={1.7} f={f} color="#E6E8E6" opacity={mix(0.65, 0.95, hidden)} />)}
        <mask id="bino"><rect x={-200} y={-200} width={2200} height={1400} fill="#fff" /><circle cx={560} cy={380} r={360} /><circle cx={1120} cy={380} r={360} /></mask><rect x={-200} y={-200} width={2200} height={1400} fill={INK} mask="url(#bino)" />
      </Svg></Shot>
      <Shot at="normal"><Bg color={PAPER} /><Svg>
        <g transform={`rotate(${Math.sin(f / 14) * 8} 840 450)`}><Face x={840} y={450} r={250} eyes="M-50,-35 v18 M40,-45 v18 M-65,-60 h32 M26,-66 l28,-6" mouth="M-25,48 q30,-18 55,0" /></g>
        {[[380, 350, 200], [1300, 330, 260], [1480, 600, 150]].map(([x, y, s], i) => <Pop key={i} at={`normal+${6 + i * 18}`} x={x} y={y + Math.sin(f / 9 + i) * 14}><Txt y={s * 0.35} s={s} c={[OPP, US, GK][i]}>？</Txt></Pop>)}
      </Svg></Shot>
    </>
  );
};

const M3b: React.FC = () => {
  const f = useCurrentFrame();
  const n = useCue("nutmeg"), c = useCue("chapeu"), t = useCue("trap"), st = useCue("stamp"), nx = useProgress("next", 14, spring), dim = useProgress("stamp", 30);
  const px = X(f, [0, n - 25, n, n + 22, c + 10, c + 55, t], [100, 260, 300, 560, 640, 1080, 1180], Easing.linear);
  const bx = X(f, [0, n - 25, n, n + 14, c, c + 8, c + 46, t, t + 14, t + 30, t + 40], [180, 340, 380, 700, 720, 730, 1150, 1250, 1262, 1262, 1620], Easing.linear);
  const arc = clamp01((f - c - 8) / 38), by = f < c + 8 ? 690 : f < c + 46 ? 690 - Math.sin(arc * Math.PI) * 560 : f < t + 30 ? 690 - Math.abs(Math.sin(clamp01((f - c - 46) / 24) * Math.PI)) * 60 : X(f, [t + 30, t + 40], [690, 430]);
  const run = Math.sin(f / 3) * 40 * (f < t ? 1 : 0.4), goal = clamp01((f - t - 40) / 12);
  return (
    <>
      <Shot at={-10} until="habit"><Bg color="#A9CDE6" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} />
        <path d="M1480,720 V300 H1760 M1480,300 L1760,420" stroke="#fff" strokeWidth={18} fill="none" />
        <Fig x={530} y={720} color={OPP} stride={80} />
        <Fig x={940} y={720 + (arc > 0 && arc < 1 ? -20 : 0)} color={OPP} />
        <Fig x={px} y={720 - Math.abs(run) * 0.3} name="モラエス" stride={run} s={1.05} />
        <path d="M730,690 Q940,-430 1150,690" stroke="#fff" strokeWidth={8} strokeDasharray="6 20" fill="none" opacity={arc * 0.7} />
        <Ball x={bx} y={by} r={34} rot={bx} />
        {goal > 0 && <Rays x={1610} y={430} r0={60} r1={60 + goal * 120} color={GK} n={12} />}
        {f >= n && f < c && <Pop at="nutmeg" x={530} y={290}><Txt s={84} c="#1B4F72">股抜き</Txt></Pop>}
        {f >= c && f < t && <Pop at="chapeu" x={940} y={40}><Txt s={84} c="#1B4F72">シャペウ</Txt></Pop>}
        {f >= t && <Pop at="trap" x={1180} y={250}><Txt s={84} c="#1B4F72">トラップ</Txt></Pop>}
      </Svg></Shot>
      <Shot at="habit"><Bg color={PAPER} /><Svg>
        <Cloud x={840} y={370} f={f} s={mix(2, 2.4, dim)} opacity={1 - dim * 0.75} />
        {[0, 1, 2, 3, 4].map((i) => { const p = clamp01((f - st - i * 11) / 7); return p > 0 && <g key={i} transform={`rotate(${[-8, 5, -3, 7, -5][i]} ${240 + i * 300} 400)`}><Win x={240 + i * 300} y={400 - Math.abs(Math.sin(f / 5 + i)) * 60 * clamp01(nx)} r={130} k={mix(2.2, 1, p)} opacity={p} /></g>; })}
      </Svg></Shot>
    </>
  );
};

const Second: React.FC = () => <LongBall second />;
const First: React.FC = () => <LongBall />;
const Ko: React.FC = () => <Quality at="ko2" />;
const Aim: React.FC = () => {
  const f = useCurrentFrame(), u = clamp01(((f - useCue("aim")) % 70) / 30), e = Easing.in(Easing.quad)(u);
  return <><GoalBg /><Svg><Net /><g transform={`translate(1280 200) rotate(${f})`} stroke={US} strokeWidth={14} fill="none"><circle r={110} /><path d="M-150,0 H-60 M60,0 H150 M0,-150 V-60 M0,60 V150" /></g><Ball x={mix(500, 1280, e)} y={mix(900, 200, e)} r={mix(110, 46, e)} rot={f * 14} />{u >= 1 && <Rays x={1280} y={200} r0={130} r1={220} color={GK} n={16} rot={f} />}<Man x={360} y={720} r={130} name="モラエス" /></Svg></>;
};
const Few: React.FC = () => { const f = useCurrentFrame(); return <><Bg color={PAPER} /><Svg>{Array.from({ length: 32 }, (_, i) => { const me = i === 12; return <g key={i}>{me && <Rays x={130 + (i % 8) * 203} y={110 + Math.floor(i / 8) * 190} r0={95} r1={130} color={GK} rot={f} />}<circle cx={130 + (i % 8) * 203} cy={110 + Math.floor(i / 8) * 190} r={me ? 82 : 58} fill={me ? US : "#CFC9B8"} /></g>; })}</Svg></>; };
const Zeros: React.FC = () => { const f = useCurrentFrame(), s = useCue("zero"); return <><Bg color={NIGHT} /><Svg>{[0, 1, 2, 3, 4].map((i) => { const p = spring(clamp01((f - s - 20 - i * 10) / 12)); return <g key={i} transform={`translate(${200 + i * 320} ${400 + Math.sin(f / 9 + i) * 16}) scale(${Math.max(0, p)})`}><circle r={140} fill={GK} /><Txt y={75} s={210}>0</Txt></g>; })}</Svg></>; };

export default {
  scenes: {
    title: titleCard(3, "讃岐", "新潟"),
    m3a: withCuts(M3a, [["lb", "second", First], ["second", "style", Second], ["ko", undefined, Ko]]),
    m3b: withCuts(M3b, [["aim", "few", Aim], ["few", "save", Few], ["save", "zero", Saves], ["zero", "habit", Zeros]]),
  },
} satisfies VideoDef;
