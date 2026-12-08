import React from "react";
import { useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Svg, useCue, useProgress } from "../../kit";
import { Bg, GRASS, GRAY, GoalBg, INK, Lineup, Man, Net, OPP, PAPER, Pop, Shot, Txt, US, clamp01, mix, spring, titleCard, withCuts } from "../../football";

const M6: React.FC = () => {
  const f = useCurrentFrame();
  const ph = useProgress("spoil", 18, spring), note = useProgress("spoil+30", 14, spring), vo = useProgress("void", 12), fade = useProgress("forget", 34), pen = f - useCue("pen"), hope = useProgress("hope", 16, spring);
  const w = clamp01(pen / 50);
  return (
    <>
      <Shot at={-10} until="void"><Bg color="#DCE5EC" /><Svg>
        <rect x={160} y={30} width={1040} height={620} rx={30} fill={INK} /><rect x={200} y={70} width={960} height={540} fill={GRASS} /><path d="M680,70 V610 M790,340 a110,110 0 1 1 -1,-10" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => <Man key={i} x={380 + i * 190 + Math.sin(f / 12 + i) * 24} y={220 + (i % 2) * 220} r={34} color={i % 2 ? OPP : US} />)}
        <circle cx={680} cy={340} r={110} fill="#000" opacity={0.6} /><path d="M645,280 L750,340 L645,400 Z" fill="#fff" />
        <rect x={200} y={590} width={960} height={20} fill="#ffffff66" /><rect x={200} y={590} width={Math.min(960, f * 1.2)} height={20} fill={US} /><path d="M560,650 h240 l40,130 h-320 Z" fill={INK} />
        <g transform={`translate(${mix(1900, 1330, ph)} 400) rotate(6)`}><rect x={-190} y={-350} width={380} height={700} rx={50} fill={INK} /><rect x={-165} y={-310} width={330} height={620} rx={24} fill="#3A4663" /></g>
        {note > 0 && <g transform={`translate(1330 300) scale(${note})`}><rect x={-270} y={-120} width={540} height={240} rx={36} fill="#fff" stroke={INK} strokeWidth={8} /><Txt y={62} s={180} c={INK}>0 - 0</Txt></g>}
      </Svg></Shot>
      <Shot at="void" until="pen"><Bg color="#101012" /><Svg><g opacity={0.9}><Txt x={540} y={530} s={mix(300, 420, vo)} c="#8C8F98">0</Txt><Txt x={1140} y={530} s={mix(300, 420, vo)} c="#8C8F98">0</Txt><path d="M760,640 H920" stroke="#8C8F98" strokeWidth={24} strokeLinecap="round" /></g></Svg></Shot>
      <Shot at="pen" until="injury"><Bg color={PAPER} /><Svg>
        <g transform="translate(400 390)"><circle r={270} fill="#FFFDF7" stroke={INK} strokeWidth={16} />{Array.from({ length: 12 }, (_, i) => <line key={i} y1={-240} y2={-205} stroke={INK} strokeWidth={12} transform={`rotate(${i * 30})`} />)}<line y2={-190} stroke={INK} strokeWidth={18} strokeLinecap="round" transform={`rotate(${pen * 14})`} /><line y2={-130} stroke={US} strokeWidth={22} strokeLinecap="round" transform={`rotate(${pen * 1.2})`} /></g>
        <rect x={860} y={30} width={660} height={720} rx={16} fill="#fff" stroke="#D8D1BF" strokeWidth={8} />
        {/* 思い出（試合のメモ）が消えていく */}
        {Array.from({ length: 48 }, (_, i) => { const x = 930 + (i % 8) * 66, y = 110 + Math.floor(i / 8) * 100, h = ((i * 37) % 48) / 48, on = clamp01(w * 1.4 - h * 0.3), off = clamp01(fade * 1.8 - h * 0.8); return <rect key={i} x={x} y={y + off * 60} width={58} height={58} rx={6} fill={[GRASS, GRASS, US, GRASS, OPP, GRASS, "#fff"][i % 7]} opacity={on * (1 - off)} />; })}
        <Pop at="forget+24" x={1190} y={420}><Txt s={260} c={GRAY}>？</Txt></Pop>
        <g transform={`translate(${1400 + Math.sin(f / 10) * 10} ${560 - Math.abs(Math.sin(f / 16)) * 24}) rotate(35)`}><rect x={-26} y={-330} width={52} height={300} fill={US} /><path d="M-26,-30 L0,40 L26,-30 Z" fill={INK} /></g>
      </Svg></Shot>
      <Shot at="injury"><Bg color="#F2DED6" /><Svg>
        {["モラエス", "落合"].map((n, i) => <g key={n} transform={`translate(${460 + i * 760} ${360 + Math.sin(f / 14 + i) * 10})`}><Man x={0} y={0} r={210} name={n} /><g transform={`translate(160 -175) rotate(${-40})`}><rect x={-120} y={-42} width={240} height={84} rx={42} fill="#F7D9A8" stroke={INK} strokeWidth={6} /><rect x={-38} y={-42} width={76} height={84} fill="#E9BE80" /></g></g>)}
        <g transform={`translate(840 ${620 - hope * 20}) scale(${hope * (1 + Math.abs(Math.sin(f / 8)) * 0.12)})`}><path d="M0,110 C-200,-20 -120,-160 0,-70 C120,-160 200,-20 0,110 Z" fill="#D8323C" /></g>
      </Svg></Shot>
    </>
  );
};

const In: React.FC = () => <Lineup at="start" names={["小野", "落合"]} />;
const NoChance: React.FC = () => { const f = useCurrentFrame(), x = 1800 - ((f * 9) % 2100); return <><GoalBg /><Svg><Net /><path d="M240,60 Q330,90 350,60 M240,60 Q270,150 240,180 M240,60 L340,160 M290,72 Q300,110 250,120" stroke="#fff" strokeWidth={5} fill="none" /><g transform={`translate(${x} ${720 - Math.abs(Math.sin(f / 9)) * 120}) rotate(${-f * 8})`} fill="none" stroke="#A07C4A" strokeWidth={9}><circle r={80} /><ellipse rx={80} ry={35} /><ellipse rx={35} ry={80} /><ellipse rx={70} ry={50} transform="rotate(45)" /></g></Svg></>; };

export default {
  scenes: {
    title: titleCard(6, "奈良", "新潟"),
    m6: withCuts(M6, [["start", "poor", In], ["poor", "injury", NoChance]]),
  },
} satisfies VideoDef;
