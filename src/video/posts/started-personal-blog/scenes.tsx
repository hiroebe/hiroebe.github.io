import React from "react";
import { Easing, Img, staticFile, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Code, Draw, Heading, Place, Svg, useCue, useProgress, type At } from "../../kit";
import { AI, BLOG, CARD, GRAY, INK, LINE, ME, Me, PAPER, Sheet, Window, YEL, cl, makeGrow, mix, spring } from "./parts";

// ---- 1 ----
const Start: React.FC = () => {
  const f = useCurrentFrame();
  const bulb = useProgress("idea", 18, spring), poor = useProgress("poor", 12), no = useProgress("nointerest", 12), never = useProgress("never", 12);
  const fade = useProgress("nointerest+25", 30);
  return (
    <>
      <Me x={60} y={220} w={560} flip={no > 0.5 && never < 0.5} />
      <Svg>
        <g transform={`translate(560 130) scale(${Math.max(0, bulb) * (1 - poor)})`}>
          {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} x2={0} y1={-105} y2={-135 - Math.sin(f / 5) * 8} transform={`rotate(${i * 45 + 22})`} stroke={YEL} strokeWidth={12} strokeLinecap="round" />)}
          <circle r={76} fill={YEL} /><rect x={-34} y={66} width={68} height={50} rx={10} fill={INK} />
        </g>
      </Svg>
      <div style={{ opacity: 1 - poor }}>
        <Appear at="idea+14" kind="pop"><Window x={760} y={130} w={880} h={540}>
          <div style={{ padding: "60px 60px" }}><Heading size={104} style={{ color: BLOG }}>個人ブログ</Heading>
            {[620, 520, 660].map((w, i) => <div key={i} style={{ width: w * cl((f - 40 - i * 8) / 14), height: 26, background: LINE, borderRadius: 13, marginTop: 34 }} />)}</div>
        </Window></Appear>
      </div>
      <div style={{ opacity: poor * (1 - no) }}>
        <Svg>
          <rect x={860} y={60} width={620} height={680} rx={20} fill={CARD} stroke={INK} strokeWidth={8} />
          <Draw at="poor+4" dur={28} d="M950,180 Q1060,120 1100,190 T1240,190 T1390,170" color={INK} width={14} />
          <Draw at="poor+28" dur={30} d="M950,340 Q980,280 1010,340 T1070,340 T1130,340 T1190,340 T1250,340 T1310,340 T1370,340" color={INK} width={14} />
          <Draw at="poor+50" dur={18} d="M940,120 L1400,400 M1400,120 L940,400" color={BLOG} width={18} />
        </Svg>
      </div>
      <div style={{ opacity: no * (1 - never) }}>
        <Svg>
          <g opacity={1 - fade * 0.6} transform="translate(900 400)">
            <path d="M0,-60 L260,-190 V190 L0,60 Z" fill={fade > 0.5 ? GRAY : AI} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <rect x={-90} y={-60} width={90} height={120} fill={INK} rx={14} />
            {[0, 1, 2].map((i) => <path key={i} d={`M${330 + i * 90},${-110 - i * 50} Q${420 + i * 90},0 ${330 + i * 90},${110 + i * 50}`} fill="none" stroke={AI} strokeWidth={18} strokeLinecap="round" opacity={(1 - fade) * (0.5 + 0.5 * Math.sin(f / 4 - i))} />)}
          </g>
        </Svg>
        <Place x={820} y={640} w={640} style={{ textAlign: "center" }}><Heading size={72} style={{ color: GRAY }}>技術発信</Heading></Place>
      </div>
      <div style={{ opacity: never }}>
        <Window x={760} y={130} w={880} h={540}><div style={{ textAlign: "center", paddingTop: 24 }}><div style={{ fontSize: 60, fontWeight: 900 }}>今までのブログ</div><Heading size={260} style={{ color: BLOG, lineHeight: 1.15, transform: `scale(${1 + 0.03 * Math.sin(f / 7)})` }}>0<span style={{ fontSize: 110 }}>本</span></Heading></div></Window>
      </div>
    </>
  );
};

// ---- 2 ----
const THOUGHTS: [number, number, string][] = [[740, 110, "設計"], [1010, 40, "名前"], [1290, 110, "理由"], [1480, 290, "やり方"], [880, 290, "比較"]];
const Forget: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = useCue("think"), g0 = useCue("forgot"), m0 = useCue("memo");
  const book = useProgress("memo", 18, spring);
  return (
    <>
      <Me x={20} y={260} w={500} />
      <Place x={500} y={500} w={440} h={250} style={{ background: INK, borderRadius: 20, border: `10px solid ${INK}`, boxSizing: "border-box", overflow: "hidden" }}>
        {[260, 340, 200, 300, 240].map((w, i) => <div key={i} style={{ marginLeft: 24 + (i % 3) * 30, marginTop: 20, height: 18, borderRadius: 9, width: w * cl((f - 18 - i * 14) / 12), background: [ME, YEL, "#8FB7D6", BLOG, ME][i] }} />)}
      </Place>
      <div style={{ position: "absolute", left: 460, top: 750, width: 520, height: 30, background: "#555B6B", borderRadius: 15 }} />
      <Svg>
        {THOUGHTS.map(([x, y, s], i) => {
          const p = spring(cl((f - t0 - i * 11) / 14)), gone = cl((f - g0 - 8 - i * 12) / 18), back = cl((f - m0 - 28 - i * 9) / 22), e = Easing.in(Easing.quad)(back);
          if (f < t0 + i * 11 || back >= 1) return null;
          const X = mix(x, 1300, e), Y = mix(y, 590, e) + Math.sin(f / 11 + i) * 8;
          return (
            <g key={s} transform={`translate(${X} ${Y}) scale(${p * (1 - e * 0.6)})`}>
              <ellipse rx={130} ry={82} fill={CARD} fillOpacity={1 - gone} stroke={gone > 0.5 ? GRAY : ME} strokeWidth={8} strokeDasharray={gone > 0.5 && !back ? "16 14" : undefined} />
              <text y={20} fontSize={54} fontWeight={900} textAnchor="middle" fill={ME} opacity={back > 0 ? 1 : 1 - gone}>{s}</text>
              <text y={34} fontSize={96} fontWeight={900} textAnchor="middle" fill={GRAY} opacity={back > 0 ? 0 : gone}>?</text>
            </g>
          );
        })}
        <g transform={`translate(1300 600) scale(${Math.max(0, book)})`}>
          <path d="M0,-120 Q-120,-170 -260,-130 V130 Q-120,90 0,140 Q120,90 260,130 V-130 Q120,-170 0,-120 Z" fill={CARD} stroke={BLOG} strokeWidth={12} strokeLinejoin="round" />
          <path d="M0,-120 V140" stroke={BLOG} strokeWidth={10} />
          <text x={-130} y={25} fontSize={64} fontWeight={900} textAnchor="middle" fill={BLOG}>備忘</text><text x={130} y={25} fontSize={64} fontWeight={900} textAnchor="middle" fill={BLOG}>録</text>
        </g>
      </Svg>
    </>
  );
};

// ---- 3 ----
const Ai: React.FC = () => {
  const f = useCurrentFrame();
  const low = useProgress("low", 40, Easing.inOut(Easing.cubic)), jump = useProgress("low+34", 44, Easing.inOut(Easing.quad)), sup = useProgress("support", 14), swap = useProgress("support+18", 24, Easing.inOut(Easing.cubic)), flood = useProgress("flood", 14), better = useProgress("better", 20, spring);
  const top = mix(120, 590, low);
  const f0 = useCue("flood");
  return (
    <>
      <div style={{ opacity: 1 - sup }}>
        <Svg>
          <line x1={0} x2={1680} y1={770} y2={770} stroke={INK} strokeWidth={10} />
          <g stroke={BLOG} strokeWidth={26} strokeLinecap="round"><path d={`M780,${top} V760 M1060,${top} V760`} /><path d={`M740,${top} H1100`} strokeWidth={44} /></g>
          <g opacity={1 - cl(jump * 8)}><Arrow at="low" from={[1240, 160]} to={[1240, 540]} dur={30} color={AI} width={18} /></g>
          <text x={1300} y={280} fontSize={120} fontWeight={900} fill={AI} opacity={cl((f - 15) / 10)}>AI</text>
        </Svg>
        <Me x={mix(120, 1240, jump)} y={390 - Math.sin(Math.PI * jump) * 320} w={420} rot={Math.sin(Math.PI * jump) * -10} />
      </div>
      <div style={{ opacity: sup * (1 - flood) }}>
        <Place x={140} y={40} w={620} style={{ fontSize: 80, fontWeight: 900, textAlign: "center", color: AI }}>構成</Place>
        <Place x={920} y={40} w={620} style={{ fontSize: 80, fontWeight: 900, textAlign: "center", color: AI }}>校正</Place>
        {["起", "転", "承", "結"].map((c, i) => {
          const y = i === 1 ? mix(1, 2, swap) : i === 2 ? mix(2, 1, swap) : i;
          const x = 200 + (i === 1 ? 60 : i === 2 ? -60 : 0) * Math.sin(Math.PI * swap);
          return <Place key={c} x={x} y={190 + y * 146} w={500} h={120} style={{ background: CARD, border: `6px solid ${i === 1 || i === 2 ? AI : INK}`, borderRadius: 16, fontSize: 64, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>{c}</Place>;
        })}
        <Place x={920} y={190} w={620} h={560} style={{ background: CARD, border: `6px solid ${INK}`, borderRadius: 16, boxSizing: "border-box" }} />
        <Svg>
          <text x={1230} y={400} fontSize={130} fontWeight={900} textAnchor="middle" fill={INK}>構成<tspan>!</tspan></text>
          <Draw at="support+50" dur={14} d="M1060,355 H1400" color={BLOG} width={16} />
          <g opacity={cl((f - useCue("support") - 62) / 10)}><text x={1230} y={630} fontSize={150} fontWeight={900} textAnchor="middle" fill={BLOG}>校正!</text></g>
        </Svg>
      </div>
      <div style={{ opacity: flood }}>
        <Svg>
          {Array.from({ length: 46 }, (_, i) => {
            const p = cl((f - f0 - i * 2.2) / 22), x = ((i * 293) % 1873) - 80, row = Math.floor(i / 10), y = mix(-260, 800 - row * 62 - (i % 3) * 14, Easing.in(Easing.quad)(p));
            return <Sheet key={i} x={x} y={y} s={0.9} color={GRAY} label="AI" rot={((i * 47) % 71) - 35} />;
          })}
        </Svg>
        <div style={{ opacity: cl(better * 2) }}>
          <Svg>
            {Array.from({ length: 14 }, (_, i) => <line key={i} x1={0} x2={0} y1={-300} y2={-360} transform={`translate(1010 270) rotate(${(i * 360) / 14 + f * 0.6})`} stroke={YEL} strokeWidth={16} strokeLinecap="round" />)}
            <Sheet x={1010} y={mix(700, 270, better)} s={2} color={BLOG} />
          </Svg>
          <Me x={430} y={mix(500, 110, better)} w={400} />
        </div>
      </div>
    </>
  );
};

export default { scenes: { start: Start, forget: Forget, ai: Ai, grow: makeGrow("both", "both", "last") } } satisfies VideoDef;
