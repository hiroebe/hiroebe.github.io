import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Arrow, Draw, Svg, useCue, useProgress } from "../../kit";
import { Ball, Bg, DrawPass, Fig, GK, GRASS, GRAY, GoalBg, INK, Keeper, LB, Man, NIGHT, Net, OPP, PAPER, Pitch, Pop, Quality, Rain, Rays, Shot, Txt, US, Win, clamp01, mix, spring, titleCard, withCuts } from "../../football";

const M2a: React.FC = () => {
  const f = useCurrentFrame();
  const fall = useProgress("lost", 14, Easing.out(Easing.bounce)), line = useProgress("score+78", 12), a = useProgress("score+6", 26), b2 = useProgress("score+30", 34);
  const h = Math.max(0, f - useCue("hook")), u = (h % 46) / 46, pull = clamp01((u - 0.35) / 0.65), hk = Math.min(Math.floor(h / 46), 2);
  const bx = [1200, 1380, 1060][hk % 3], by = [520, 300, 640][hk % 3];
  const tip: [number, number] = [760 - pull * 60, 100 + (u > 0.35 ? Math.sin(f) * 8 : 0)];
  const cast = clamp01(u / 0.3), hx = mix(mix(tip[0], bx, cast), 480, pull), hy = mix(mix(tip[1] + 100, by, cast), 420, pull);
  const down = useProgress("chance+20", 34, Easing.inOut(Easing.cubic)), up = useProgress("if", 30, Easing.inOut(Easing.cubic));
  return (
    <>
      <Shot at={-10} until="score"><Bg color={NIGHT} /><Svg><Rain f={f} /><g transform={`translate(840 ${mix(-400, 640, fall)}) scale(${1 + fall * 0.12} ${1 - 0.25 * fall})`}><Txt s={480} c={LB}>惨敗</Txt></g></Svg></Shot>
      <Shot at="score" until="hook"><Bg color={PAPER} /><Svg>
        <line x1={160} y1={190} x2={1520} y2={190} stroke={US} strokeWidth={mix(10, 18, line)} /><Txt x={240} y={160} s={72} c={US}>勝ち</Txt>
        <rect x={520} y={mix(190, 220, line)} width={240} height={200 * a} fill={GK} rx={12} /><rect x={980} y={220} width={240} height={510 * b2} fill={OPP} rx={12} />
        <Txt x={640} y={150} s={72}>内容</Txt><Txt x={1100} y={150} s={72}>スコア</Txt>
        <g opacity={line}><Arrow at="score+78" from={[640, 400]} to={[640, 240]} color={INK} width={10} /></g>
      </Svg></Shot>
      <Shot at="hook" until="chance"><Pitch /><Svg>
        {[[1200, 520], [1380, 300], [1060, 640]].map(([x, y], i) => <Man key={i} x={x + 70} y={y} r={56} color={OPP} />)}
        <path d={`M300,700 Q520,160 ${tip[0]},${tip[1]}`} stroke="#6B4A2B" strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d={`M${tip[0]},${tip[1]} L${hx},${hy - 40}`} stroke="#fff" strokeWidth={5} />
        <Ball x={u < 0.3 ? bx : hx} y={u < 0.3 ? by : hy} r={40} rot={f * 6} />
        <path d={`M${hx},${hy - 44} v30 a24,24 0 1 1 -44,0`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        <Man x={290} y={680} r={84} name="新潟" />
      </Svg></Shot>
      <Shot at="chance"><Bg color={PAPER} /><Svg>
        <Draw d="M460,400 C800,400 820,630 1180,630" at="chance+20" dur={34} color={OPP} width={24} />
        <g opacity={up}><path d={`M460,400 C800,400 820,170 1180,170`} pathLength={100} stroke={US} strokeWidth={20} strokeDasharray="4 4" strokeDashoffset={-f * 0.25} fill="none" /></g>
        <circle cx={320} cy={400} r={190} fill={GK} /><Txt x={320} y={425} s={76}>チャンス</Txt>
        <g opacity={down}><Win x={1330} y={630} r={130} ch="敗" color={OPP} /></g>
        <Pop at="if+14" x={1330} y={170}><Win x={0} y={0} r={140} ch="勝" /><Txt x={220} y={50} s={150} c={US}>？</Txt></Pop>
      </Svg></Shot>
    </>
  );
};

const M2b: React.FC = () => {
  const f = useCurrentFrame();
  const soft = useProgress("soft", 12), y0 = Math.abs(Math.sin(f / 11)), sq = 1 - 0.35 * soft * Math.max(0, 1 - y0 * 3);
  const slide = useProgress("yellow", 24, Easing.in(Easing.quad)), down = useProgress("yellow+22", 14), card = useProgress("yellow+45", 16, spring);
  const fall = useProgress("fall+50", 34, Easing.out(Easing.bounce)), miss = useProgress("miss", 14), sw = useProgress("next+6", 16, spring);
  return (
    <>
      <Shot at={-10} until="yellow"><Pitch /><Svg>
        <Man x={560} y={mix(390, 400, soft)} r={190} name="石山青空" />
        <ellipse cx={960} cy={640} rx={110 - y0 * 40} ry={20} fill={INK} opacity={0.25} />
        <g transform={`translate(960 ${640 - 80 * sq - y0 * mix(60, 260, soft)}) scale(${1 + (1 - sq) * 0.8} ${sq})`}><Ball x={0} y={0} r={80} rot={f * 2} /></g>
        <Pop at="soft+40" x={1360} y={330}><Rays x={0} y={-40} r0={170} r1={230 + Math.sin(f / 4) * 15} color={GK} n={14} w={14} /><path d="M-60,100 Q-130,40 -130,-40 A130,130 0 0 1 130,-40 Q130,40 60,100 Z" fill="#FFE79A" stroke={INK} strokeWidth={9} /><rect x={-56} y={100} width={112} height={70} rx={14} fill="#8A8678" stroke={INK} strokeWidth={9} /></Pop>
      </Svg></Shot>
      <Shot at="yellow" until="fall"><Bg color="#C9E0CC" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} />
        <Fig x={mix(820, 900, down)} y={720} rot={82 * down} />
        <Fig x={mix(60, 620, slide)} y={720} name="岩尾" color={OPP} rot={mix(10, -50, slide)} stride={60} />
        <g transform={`translate(1340 ${mix(1100, 280, card)}) rotate(${8 + Math.sin(f / 3) * 2})`}><rect x={-170} y={-240} width={340} height={480} rx={24} fill="#FFD21F" stroke={INK} strokeWidth={12} /><path d="M-95,-60 L-35,-25 M95,-60 L35,-25 M-60,90 q60,-50 120,0" stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none" /></g>
      </Svg></Shot>
      <Shot at="fall" until="next"><Bg color="#4A5878" /><Svg>
        <line x1={240} y1={755} x2={1440} y2={755} stroke="#55607A" strokeWidth={10} />
        <g transform={`rotate(${miss * 8} 840 750)`}><Keeper x={840} y={500} mouth={fall > 0.2 ? "M-24,-92 q24,-18 48,0" : "M-24,-100 q24,18 48,0"} /></g>
        <Rays x={840} y={420} r0={330} r1={400} color={GK} n={18} w={14} rot={f * 0.4} opacity={1 - fall} />
        {miss < 0.1 ? <ellipse cx={mix(840, 1180, fall)} cy={mix(245, 735, fall)} rx={100} ry={25} fill="none" stroke={GK} strokeWidth={16} /> : <g stroke={GRAY} strokeWidth={16} fill="none" strokeLinecap="round"><path d="M1070,735 a90,24 0 0 1 90,-24" transform={`translate(${-30 * miss} 0)`} /><path d="M1200,711 a90,24 0 0 1 60,36" transform={`translate(${40 * miss} 0)`} /></g>}
        <Pop at="miss+8" x={330} y={330}><rect x={-170} y={-190} width={340} height={380} rx={24} fill="#FFFDF7" /><rect x={-170} y={-190} width={340} height={90} rx={24} fill={US} /><Txt y={80} s={130}>今日</Txt></Pop>
        <Pop at="miss+46" x={1000} y={300}><path d="M0,-50 Q40,10 0,40 Q-40,10 0,-50" fill="#6FB6F2" /></Pop>
      </Svg></Shot>
      <Shot at="next"><Bg color={sw > 0.5 ? US : OPP} /><Svg>
        <rect x={420} y={210} width={840} height={380} rx={190} fill="#FFFDF7" /><circle cx={mix(610, 1070, sw)} cy={400} r={160} fill={sw > 0.5 ? US : OPP} />
        <g transform={`translate(${mix(610, 1070, sw)} 400)`}><Txt y={60} s={170} c="#fff">{sw > 0.5 ? "勝" : "敗"}</Txt></g>
      </Svg></Shot>
    </>
  );
};

const Snow: React.FC = () => {
  const f = useCurrentFrame(), p = clamp01((f - useCue("snow")) / 190), x = mix(160, 1250, p), r = mix(50, 250, p);
  return <><Bg color="#BFD8E8" /><Svg><path d="M-140,240 L1800,960 V1100 H-140 Z" fill="#fff" /><g transform={`translate(${x} ${240 + (x + 140) * 0.371 - r * 1.06}) rotate(${p * 700})`}><circle r={r} fill="#F4F8FB" stroke={OPP} strokeWidth={12} /><path d={`M${-r * 0.6},0 A${r * 0.6},${r * 0.6} 0 0 1 0,${-r * 0.6}`} stroke={OPP} strokeWidth={10} fill="none" opacity={0.5} /></g><Txt x={x} y={Math.max(60, 240 + (x + 140) * 0.371 - r * 2.3)} s={90} c={OPP}>点差</Txt></Svg></>;
};
const Goof: React.FC = () => {
  const p = useProgress("goof+20", 40, Easing.inOut(Easing.quad)), f = useCurrentFrame();
  return <><Pitch /><Svg><rect x={-20} y={280} width={30} height={220} fill="#fff" /><Man x={820} y={390} r={130} name="石山青空" color={p > 0.3 ? "#B4614A" : US} /><Man x={mix(1200, 560, p)} y={mix(300, 420, p)} r={80} color={OPP} /><Ball x={mix(960, 60, p)} y={390} r={40} rot={-f * 14} />{p > 0.6 && <Txt x={960} y={270} s={130} c="#fff">…</Txt>}</Svg></>;
};
const Job: React.FC = () => <DrawPass name="石山" />;
const More: React.FC = () => { const f = useCurrentFrame(); return <><Pitch /><Svg><Man x={840} y={400} r={150} name="石山青空" />{[0, 1, 2, 3, 4, 5].map((i) => { const u = ((f + i * 14) % 84) / 84, a = (i / 6) * Math.PI * 2; return <g key={i} opacity={Math.sin(Math.PI * u)} transform={`translate(${840 + Math.cos(a) * (180 + u * 480)} ${400 + Math.sin(a) * (160 + u * 220)})`}><circle r={100} fill={GK} /><Txt y={16} s={44}>チャンス</Txt></g>; })}</Svg></>; };
const Far: React.FC = () => {
  const f = useCurrentFrame(), far = useProgress("far", 16), b = clamp01(((f - useCue("pos")) % 60) / 24);
  return <><GoalBg /><Svg><Net /><rect x={900} y={72} width={528} height={626} fill={US} opacity={0.25 + far * 0.25 + Math.sin(f / 6) * 0.08} /><Keeper x={480} y={460} mouth="M-24,-92 q24,-18 48,0" /><Ball x={mix(700, 1260, b)} y={mix(1050, 260, b)} r={mix(100, 46, b)} rot={f * 16} />{far > 0 && <Txt x={1170} y={460} s={130} c="#fff">ファー</Txt>}</Svg></>;
};
const OneOnOne: React.FC = () => {
  const f = useCurrentFrame(), u = (f % 60) / 60, a = clamp01(u / 0.4), b = clamp01((u - 0.4) / 0.6);
  return <><Bg color="#A9CDE6" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} /><path d="M1480,720 V240 H1760" stroke="#fff" strokeWidth={18} fill="none" /><Fig x={420} y={720} color={OPP} s={1.2} stride={60} /><Keeper x={1080} y={480} up={Math.sin(Math.PI * clamp01(u * 1.3))} /><Ball x={b > 0 ? mix(960, 300, b) : mix(520, 960, a)} y={b > 0 ? mix(400, -200, b) : mix(680, 400, a)} r={44} rot={f * 16} />{b > 0 && <Rays x={960} y={400} r0={50 + b * 60} r1={110 + b * 90} color={GK} n={12} opacity={1 - b} />}</Svg></>;
};
const Ko: React.FC = () => <Quality at="ko+6" opp />;

export default {
  scenes: {
    title: titleCard(2, "徳島", "新潟"),
    m2a: withCuts(M2a, [["snow", undefined, Snow]]),
    m2b: withCuts(M2b, [["goof", "job", Goof], ["job", "more", Job], ["more", "yellow", More], ["pos", "miss", Far], ["one", "ko", OneOnOne], ["ko", "next", Ko]]),
  },
} satisfies VideoDef;
