import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Arrow, Draw, Svg, useCue, useProgress } from "../../kit";
import { Ball, Bg, Cloud, Confetti, Face, Fig, GK, GRASS, GRAY, God, INK, Keeper, Man, NIGHT, Net, OPP, PAPER, Pitch, Pop, Rain, Rays, SKIN, Shot, Star, Txt, US, Win, clamp01, mix, spring, titleCard, withCuts } from "../../football";

const M1a: React.FC = () => {
  const f = useCurrentFrame();
  const drop = useProgress("league", 22, Easing.out(Easing.bounce)), fist = useProgress("guts+12", 14, spring), stamp = useProgress("guts+50", 10, spring);
  const gk = f - useCue("gk"), land = useProgress("hope", 18, spring);
  return (
    <>
      <Shot at={-10} until="league"><Bg color={NIGHT} /><Svg><Rain f={f} /><Face x={840} y={400 + Math.sin(f / 12) * 12} r={270} eyes="M-58,-15 q18,16 36,0 M22,-15 q18,16 36,0" mouth="M-35,50 q35,-32 70,0" /><ellipse cx={720} cy={430 + ((f * 5) % 200)} rx={20} ry={30} fill="#6FB6F2" /><ellipse cx={960} cy={430 + ((f * 5 + 90) % 200)} rx={20} ry={30} fill="#6FB6F2" /></Svg></Shot>
      <Shot at="league" until="guts"><Bg color={PAPER} /><Svg>
        <g transform={`translate(${840 + Math.sin(f / 10) * 8} ${mix(-500, 0, drop)})`}><path d="M-400,-400 V80 M400,-400 V80" stroke={INK} strokeWidth={10} /><rect x={-600} y={70} width={1200} height={280} rx={30} fill={US} /><Txt y={272} s={170} c="#fff">？？？リーグ</Txt></g>
        <Face x={840} y={600} r={150} eyes="M-40,-30 a14,14 0 1 1 1,0 M40,-30 a14,14 0 1 1 1,0" mouth="M-18,48 a18,24 0 1 0 36,0 a18,24 0 1 0 -36,0" />
      </Svg></Shot>
      <Shot at="guts" until="gk"><Bg color={US} /><Svg>
        <Rays x={1260} y={330} r0={280} r1={1500} color="#EC7A58" n={20} w={60} rot={f * 0.7} />
        <g transform={`translate(1260 ${mix(700, 0, fist) + Math.sin(f / 3) * 8})`}><rect x={-80} y={420} width={160} height={700} fill={SKIN} stroke={INK} strokeWidth={10} /><rect x={-150} y={190} width={300} height={260} rx={80} fill={SKIN} stroke={INK} strokeWidth={10} />{[-75, 0, 75].map((x) => <line key={x} x1={x} y1={200} x2={x} y2={310} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}<path d="M-140,330 H60" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>
        <g transform="rotate(-4 470 400)"><rect x={160} y={110} width={620} height={580} rx={16} fill="#FFFDF7" /><Txt x={470} y={240} s={84}>契約更新</Txt><path d="M230,300 H710 M230,640 H520" stroke="#D8D1BF" strokeWidth={8} /><Txt x={470} y={450} s={110} c={US}>藤原奏哉</Txt></g>
        <g transform={`translate(660 590) scale(${mix(2, 1, stamp)}) rotate(-14)`} opacity={stamp > 0 ? 1 : 0}><circle r={90} fill="none" stroke="#C8261B" strokeWidth={12} /><Txt y={36} s={100} c="#C8261B">済</Txt></g>
      </Svg></Shot>
      <Shot at="gk"><Bg color={GRASS} /><Bg color={`linear-gradient(${NIGHT} 0 70%, transparent 70%)`} /><Svg><Net />
        {land > 0 && <Rays x={840} y={420} r0={320} r1={320 + land * 160} color={GK} n={18} w={18} rot={f * 0.5} />}
        {[[400, 200], [1280, 260], [480, 560]].map(([x, y], i) => { const p = clamp01((gk - 10 - i * 20) / 12); return <Ball key={i} x={mix(840, x, p)} y={mix(1050, y, p)} r={mix(90, 46, p)} rot={p * 300} opacity={p > 0 ? 1 - Math.min(1, land) * 0.6 : 0} />; })}
        {land === 0 ? <g><circle cx={840} cy={420} r={150} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="26 20" strokeDashoffset={f} /><Txt x={840} y={480} s={170} c="#fff">？</Txt></g> : <Keeper x={840} y={mix(-400, 460, land)} up={clamp01(land)} />}
      </Svg></Shot>
    </>
  );
};

const M1b: React.FC = () => {
  const f = useCurrentFrame();
  const lead = useProgress("lead", 26), pushed = useProgress("pushed", 45), hide = useProgress("lead", 10), goal = useProgress("lead+22", 14, spring);
  const b = mix(mix(840, 1430, lead), 200, pushed) + Math.sin(f / 8) * 10;
  const t = Math.max(0, f - useCue("long")), u = (t % 70) / 70, broken = useProgress("broken", 14), god = useProgress("god", 34), go = useProgress("go", 20, spring);
  const out = clamp01(u / 0.5), bk = clamp01((u - 0.5) / 0.5), jump = Math.sin(Math.PI * clamp01((u - 0.28) / 0.44));
  return (
    <>
      <Shot at={-10} until="long"><Pitch /><Svg>
        <rect x={b} y={0} width={1680 - b} height={780} fill={OPP} opacity={0.6} />
        <g opacity={hide}>
          {[0, 1, 2, 3, 4].map((i) => <Man key={i} x={Math.max(70, b - 110 - (i % 2) * 90)} y={110 + i * 140} r={44} />)}
          {[0, 1, 2, 3, 4].map((i) => <Man key={i} x={Math.min(1620, b + 110 + (i % 2) * 90)} y={110 + i * 140} r={44} color={OPP} />)}
          <Ball x={mix(900, 1660, lead)} y={390} r={34} rot={lead * 700} opacity={1 - pushed} />
          <g opacity={1 - pushed}><Rays x={1600} y={390} r0={70} r1={70 + goal * 110} color={GK} n={12} opacity={clamp01(goal)} /></g>
          {pushed > 0 && [150, 390, 630].map((y) => <Arrow key={y} at="pushed" from={[1500, y]} to={[mix(1400, 620, pushed), y]} dur={2} color="#fff" width={16} />)}
        </g>
        <g opacity={1 - hide}><Win x={840} y={390} r={250} k={1} /><Cloud x={1060} y={560} f={f} s={1} /></g>
      </Svg></Shot>
      <Shot at="long" until="god"><Bg color="#A9CDE6" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} />
        <path d="M280,600 Q720,-340 1160,250" stroke="#fff" strokeWidth={8} strokeDasharray="6 22" strokeLinecap="round" fill="none" />
        <Fig x={200} y={720} stride={30 + Math.sin(Math.min(1, u * 8) * Math.PI) * 40} />
        <Fig x={1080} y={720 - jump * 60} name="若月" />
        <Fig x={1270} y={720 - jump * 100} name="CB" color={OPP} s={1.3} />
        <Ball x={u < 0.5 ? mix(260, 1200, out) : mix(1200, 560, bk)} y={u < 0.5 ? mix(660, 170, out) - Math.sin(out * Math.PI) * 330 : mix(170, 690, bk * bk)} r={42} rot={t * 9 * (u < 0.5 ? 1 : -1)} />
        <Draw d="M560,120 L860,460" at="broken" dur={8} color={US} width={34} /><Draw d="M860,120 L560,460" at="broken+8" dur={8} color={US} width={34} />
      </Svg><Bg color={NIGHT} opacity={broken * 0.25} /></Shot>
      <Shot at="god"><Bg color={`radial-gradient(#FFF3CC, ${GK})`} /><Svg>
        <Rays x={840} y={400} r0={300} r1={1300} color="#FFF8E0" n={22} w={50} rot={f * 0.5} opacity={0.8} />
        {go > 0 && <Confetti f={f} />}
        <g transform={`translate(840 ${mix(1100, 450, god) + Math.sin(f / 12) * 14}) scale(${1.25 + 0.15 * go})`}>
          {[-1, 1].map((s) => <path key={s} d={`M${s * 80},-20 Q${s * 300},-220 ${s * 360},-60 Q${s * 330},-20 ${s * 300},0 Q${s * 290},50 ${s * 240},50 Q${s * 200},110 ${s * 80},80 Z`} fill="#fff" stroke={INK} strokeWidth={6} transform={`rotate(${Math.sin(f / 7) * 5 * s})`} />)}
          <Keeper x={0} y={0} up={clamp01(go)} /><ellipse cy={-235} rx={90} ry={22} fill="none" stroke={US} strokeWidth={14} />
        </g>
      </Svg></Shot>
    </>
  );
};

const Rules: React.FC = () => {
  const f = useCurrentFrame(), still = useProgress("still", 14);
  return <><Bg color={PAPER} /><Svg>
    <g transform={`rotate(${-4 + Math.sin(f / 20) * 2} 480 400)`}><rect x={150} y={30} width={660} height={730} rx={20} fill="#FFFDF7" stroke={INK} strokeWidth={8} /><Txt x={480} y={140} s={72}>レギュレーション</Txt>
      {[0, 1, 2, 3, 4].map((i) => <Pop key={i} at={`rules2+${i * 9}`} x={480} y={260 + i * 108}><Txt y={20} s={90} c={[US, OPP, GK, US, OPP][i]}>？？？？</Txt></Pop>)}</g>
    <g transform={`rotate(${Math.sin(f / 12) * 8 + still * 12} 1240 420)`}><Face x={1240} y={420} r={240} eyes="M-50,-35 v18 M40,-45 v18 M-65,-60 h32 M26,-66 l28,-6" mouth="M-25,48 q30,-18 55,0" /></g>
  </Svg></>;
};
const Autumn: React.FC = () => {
  const f = useCurrentFrame(), p = useProgress("autumn+18", 40, Easing.inOut(Easing.cubic)), a = Math.PI * p;
  const leaf = (c: string, ch: string, s: number) => <g transform={`translate(${840 + s * Math.cos(a) * 380} ${390 + s * Math.sin(a) * 260})`}><circle r={230} fill={c} /><Txt y={95} s={270} c="#fff">{ch}</Txt></g>;
  return <><Bg color={PAPER} /><Svg>{Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={((i * 173 + f * 2) % 1900) - 100} cy={((i * 119 + f * 4) % 1100) - 100} rx={20} ry={12} fill={i % 2 ? "#E58FA9" : "#D9822B"} transform={`rotate(${0})`} opacity={0.6} />)}{leaf("#E58FA9", "春", -1)}{leaf("#D9822B", "秋", 1)}</Svg></>;
};
const Off: React.FC = () => {
  const f = useCurrentFrame(), o = useCue("off"), w = useProgress("wait", 12), j = useCue("join");
  return <><Pitch /><Svg>{[0, 1, 2, 3, 4].map((i) => { const x = 180 + i * 330, gone = [1, 3, 4].indexOf(i), t = gone < 0 ? 0 : Easing.in(Easing.quad)(clamp01((f - o - 24 - gone * 14) / 24)), b = gone < 0 ? 0 : spring(clamp01((f - j - 20 - gone * 10) / 16));
    return <g key={i}>{gone >= 0 && <g opacity={t}><circle cx={x} cy={390} r={116} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={f} /><g opacity={w * (1 - clamp01(b))}><Txt x={x} y={440} s={140} c="#fff">？</Txt></g></g>}<Man x={x} y={mix(390, -320, t)} r={116} color={t > 0 ? GRAY : US} />{b > 0 && <><Rays x={x} y={390} r0={135} r1={175} color={GK} rot={f} /><Man x={x} y={mix(1000, 390, b)} r={116} /></>}</g>; })}</Svg></>;
};
const SP: [number, number][] = [[420, 520], [600, 300], [800, 480], [980, 260], [1180, 440]];
const ShortPass: React.FC = () => {
  const f = useCurrentFrame(), u = (f / 13) % 4, i = Math.floor(u), k = u - i;
  return <><Pitch /><Svg><polyline points={SP.map((p) => p.join(",")).join(" ")} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" />{SP.map(([x, y], n) => <Man key={n} x={x} y={y} r={62} />)}<Ball x={mix(SP[i][0], SP[i + 1][0], k)} y={mix(SP[i][1], SP[i + 1][1], k) - 40} r={32} rot={f * 14} /><Draw d="M380,80 L1260,700" at="short+70" dur={12} color={OPP} width={36} /><Draw d="M1260,80 L380,700" at="short+80" dur={12} color={OPP} width={36} /></Svg></>;
};
const SQ: [number, number][] = [[560, 250], [440, 400], [570, 530], [330, 300], [320, 520]];
const Squeeze: React.FC = () => {
  const f = useCurrentFrame(), u = (f / 9) % 5, i = Math.floor(u), k = u - i, A = SQ[i], B = SQ[(i + 1) % 5];
  return <><Pitch /><Svg><rect x={-20} y={280} width={30} height={220} fill="#fff" /><g transform="translate(-60 -220) scale(1.55)">{SQ.map(([x, y], n) => <Man key={n} x={x} y={y} r={38} color={OPP} />)}{[[500, 330], [450, 490], [380, 400], [260, 400]].map(([x, y], n) => <Man key={n} x={x + Math.sin(f / 5 + n) * 10} y={y} r={32} />)}<Ball x={mix(A[0], B[0], k)} y={mix(A[1], B[1], k) - 26} r={18} rot={f * 20} /></g></Svg></>;
};
const Squad: React.FC = () => { const f = useCurrentFrame(); return <><Pitch /><Svg>{[0, 1, 2, 3, 4].map((i) => <Man key={i} x={240 + i * 300} y={390 + Math.sin(f / 8 + i) * 30} r={110} color={i === 4 ? OPP : i === 0 ? GK : US} />)}</Svg></>; };
const Wild: React.FC = () => {
  const f = useCurrentFrame(), r = useProgress("rough", 14), rf = useCue("rough");
  return <><Pitch /><Svg><g opacity={1 - r}>{[[700, 250], [900, 520], [1120, 280]].map(([x, y], i) => <Man key={i} x={x} y={y} r={60} color={OPP} />)}</g>
    <g opacity={r}>{[[1300, 180], [1300, 600]].map(([x, y], i) => <Man key={i} x={mix(x, 200, clamp01((f - rf) / 50))} y={y} r={70} color={OPP} />)}</g>
    <g transform={`rotate(${r * Math.sin(f / 4) * 14} 560 400)`}><Rays x={mix(840, 620, r)} y={400} r0={210} r1={280} color={GK} rot={f} opacity={1 - r} /><Man x={mix(840, 620, r) + (1 - r) * Math.sin(f / 5) * 120} y={400} r={180} name="モラエス" color={r > 0.5 ? "#B4614A" : US} /></g></Svg></>;
};
const BigWin: React.FC = () => { const f = useCurrentFrame(); return <><Bg color={US} /><Svg><Confetti f={f} /><Win x={840} y={390} r={300 + Math.sin(f / 5) * 18} /></Svg></>; };
const LongTime: React.FC = () => { const f = useCurrentFrame(), p = useProgress("longtime+20", 40); return <><Bg color={PAPER} /><Svg><g transform={`rotate(${(1 - p) * 8} 840 390)`}><Win x={840} y={390} r={270} color={p > 0.5 ? US : GRAY} /></g>{[0, 1, 2, 3].map((i) => <Cloud key={i} x={840 + (i % 2 ? 1 : -1) * (160 + p * 900)} y={240 + Math.floor(i / 2) * 320} f={f} s={1} color="#BDB8A6" opacity={1 - p * 0.8} />)}</Svg></>; };
const Taste: React.FC = () => { const f = useCurrentFrame(); return <><Bg color="#F2C9B8" /><Svg><circle cx={840} cy={400} r={360} fill="#fff" stroke="#D8D1BF" strokeWidth={14} /><circle cx={840} cy={400} r={260} fill="none" stroke="#E6E0D0" strokeWidth={8} /><Win x={840} y={400 + Math.sin(f / 8) * 8} r={180} /><g stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" transform={`rotate(${Math.sin(f / 7) * 6} 300 400)`}><path d="M300,760 V300 M220,80 V230 Q220,300 300,300 Q380,300 380,230 V80 M300,80 V300" /></g><g transform={`rotate(${-Math.sin(f / 7) * 6} 1380 400)`}><path d="M1380,760 V440" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M1365,440 V60 Q1480,160 1440,440 Z" fill={INK} /></g></Svg></>; };
const F: React.FC = () => <Star name="藤原奏哉" />;
const B: React.FC = () => <Star name="ブーダ" mood="bad" />;
const H: React.FC = () => <Star name="日野" color={OPP} />;

export default {
  scenes: {
    title: titleCard(1, "愛媛", "新潟"),
    m1a: withCuts(M1a, [["rules", "autumn", Rules], ["autumn", "off", Autumn], ["off", "guts", Off]]),
    m1b: withCuts(M1b, [["short", "long", ShortPass], ["feet", "god", Squeeze], ["squad", "p1", Squad], ["p1", "p2", God], ["p2", "p3", F], ["p3", "p4", Wild], ["p4", "p5", B], ["p5", "p6", H], ["p6", "big", God], ["big", "longtime", BigWin], ["longtime", "taste", LongTime], ["taste", "go", Taste]]),
  },
} satisfies VideoDef;
