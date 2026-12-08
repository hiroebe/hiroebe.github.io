import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Draw, Heading, Mark, Place, Svg, useCue, useProgress, type At } from "../../kit";

// optional ラベル=青 / セットされた値=オレンジ / 未セット=灰
const OPT = "#2B6C8F", SET = "#E0502B", NONE = "#8A8678", INK = "#20242E", PAPER = "#F3EFE4", CARD = "#FFFDF7", YEL = "#E5A823";
const MONO = '"JetBrainsMono Nerd Font", "Noto Sans Mono CJK JP", monospace';
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const spring = Easing.out(Easing.back(1.7));

const Tag: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 56, style }) => (
  <span style={{ display: "inline-block", background: OPT, color: "#fff", fontFamily: MONO, fontWeight: 700, fontSize: size, lineHeight: 1.3, padding: "0.05em 0.4em", borderRadius: size * 0.25, ...style }}>optional</span>
);

// ---- 1 ----
const Title: React.FC = () => {
  const f = useCurrentFrame();
  const t2 = useProgress("t2", 16, spring), bait = useProgress("bait", 26), up = useProgress("bait+34", 26, Easing.in(Easing.cubic)), prop = useProgress("proper", 12);
  const sw = Math.sin(f / 12) * 4;
  return (
    <>
      <div style={{ opacity: 1 - prop, transform: `translateY(${-up * 900}px)` }}>
        <Place x={0} y={140} w={1680} style={{ textAlign: "center", lineHeight: 1.5, transform: `rotate(${sw}deg)`, transformOrigin: "840px -200px" }}>
          <div style={{ fontFamily: MONO, fontSize: 60, fontWeight: 700, color: NONE }}>proto3</div><Tag size={170} />
        </Place>
        <Place x={290} y={520} w={1100} h={200} style={{ opacity: Math.min(1, t2), transform: `scale(${0.7 + 0.3 * t2})`, border: `8px dashed ${INK}`, borderRadius: 24, background: CARD, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
          <Heading size={76}>optional なフィールド</Heading>
        </Place>
        <Svg>
          <Draw at="t2+35" dur={10} d="M780,430 L900,550" color={SET} width={30} /><Draw at="t2+43" dur={10} d="M900,430 L780,550" color={SET} width={30} />
        </Svg>
      </div>
      <Svg>
        <g opacity={bait > 0 ? 1 - prop : 0} transform={`translate(1330 ${mix(-700, 0, bait) - up * 900})`} fill="none" stroke={INK} strokeLinecap="round"><path d="M0,-1000 V190" strokeWidth={7} /><path d="M0,190 V330 A75,75 0 0 1 -150,330 l0,-20 m0,0 l34,26" strokeWidth={22} /></g>
      </Svg>
      <div style={{ opacity: prop, position: "absolute", inset: 0 }}>
        <Place x={0} y={70} w={1680} style={{ textAlign: "center" }}><Tag size={110} /></Place>
        <Svg><Arrow at="only" from={[840, 270]} to={[840, 400]} color={OPT} width={18} /></Svg>
        <Appear at="only" style={{ position: "absolute", left: 0, top: 430, width: 1680, textAlign: "center" }}>
          <Heading size={96}>optional なフィールド <span style={{ position: "relative", color: SET, display: "inline-block" }}>だけ<Strike at="only+55" /></span> に</Heading>
        </Appear>
      </div>
    </>
  );
};
const Strike: React.FC<{ at: At }> = ({ at }) => { const p = useProgress(at, 14); return <span style={{ position: "absolute", left: -10, top: "48%", height: 18, width: `calc(${p * 100}% + ${p * 20}px)`, background: INK, borderRadius: 9 }} />; };

// ---- コード風の行 ----
const Field: React.FC<{ type: string; name: string; n: number; tag?: number; hl?: boolean; size?: number }> = ({ type, name, n, tag = 0, hl, size = 56 }) => (
  <div style={{ display: "flex", alignItems: "center", height: size * 1.75, paddingLeft: size, fontFamily: MONO, fontSize: size, fontWeight: 700, background: hl ? "#ffffff18" : undefined, whiteSpace: "pre" }}>
    <span style={{ width: size * 5.9 * Math.min(1, tag), overflow: "visible", display: "inline-block" }}>{tag > 0 && <Tag size={size * 0.95} style={{ transform: `scale(${tag})`, transformOrigin: "left" }} />}</span>
    <span style={{ color: "#8FB7D6" }}>{type} </span><span style={{ color: PAPER }}>{name} = {n};</span>
  </div>
);
const Panel: React.FC<{ x: number; y: number; w: number; children: React.ReactNode }> = ({ x, y, w, children }) => (
  <Place x={x} y={y} w={w} style={{ background: INK, borderRadius: 24, padding: "36px 40px", boxSizing: "border-box", color: PAPER, fontFamily: MONO, fontSize: 56, fontWeight: 700 }}>{children}</Place>
);

// ---- 2 ----
const History: React.FC = () => {
  const f = useCurrentFrame();
  const want = useProgress("want", 16, spring), att = useProgress("attach+10", 16, spring), doc = useProgress("doc", 20);
  return (
    <>
      <div style={{ opacity: 1 - doc, transform: `translateX(${-doc * 200}px)` }}>
        <Appear at={0}><Panel x={120} y={190} w={1440}>
          <div>message User {"{"}</div>
          <Field type="string" name="name" n={1} /><Field type="string" name="nickname" n={2} tag={Math.max(0, att)} hl={att > 0} />
          <div>{"}"}</div>
        </Panel></Appear>
        <Appear at="label+35" style={{ position: "absolute", left: 120, top: 20 }}><div style={{ transform: `rotate(${Math.sin(f / 10) * 4}deg) scale(${1 + 0.1 * want})`, opacity: 1 - Math.min(1, Math.max(0, att)) }}><Tag size={110} /></div></Appear>
        <Svg><Arrow at="want+4" from={[1330, 690]} to={[1190, 490]} color={YEL} width={16} /></Svg>
        <Appear at="want+4" style={{ position: "absolute", left: 1010, top: 705, width: 670 }}><Heading size={60}>optional なフィールド</Heading></Appear>
      </div>
      <div style={{ opacity: doc, transform: `translateY(${(1 - doc) * 120}px)` }}>
        <Place x={190} y={30} w={1300} h={730} style={{ background: CARD, border: `8px solid ${INK}`, borderRadius: 24, padding: "48px 70px", boxSizing: "border-box" }}>
          <div style={{ fontSize: 48, fontWeight: 700, color: NONE }}>公式ドキュメント（protobuf.dev）</div>
          <div style={{ marginTop: 60, fontFamily: MONO, fontSize: 84, fontWeight: 700, color: OPT }}>optional</div>
          <div style={{ fontSize: 72, fontWeight: 900 }}><Mark at="doc+35">recommended</Mark></div>
          <div style={{ marginTop: 40, fontFamily: MONO, fontSize: 84, fontWeight: 700, color: NONE }}>implicit</div>
          <div style={{ fontSize: 72, fontWeight: 900 }}><Mark at="doc+62" color="#F0B3A0">not recommended</Mark></div>
        </Place>
      </div>
    </>
  );
};

// ---- 3,4 共通: 送る側 → 受け取る側 ----
const BoxV: React.FC<{ x: number; y: number; kind: "zero" | "unset" | "read" }> = ({ x, y, kind }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-95} y={-85} width={190} height={170} rx={22} fill={kind === "unset" ? "none" : CARD} stroke={kind === "zero" ? SET : kind === "unset" ? NONE : INK} strokeWidth={10} strokeDasharray={kind === "unset" ? "22 18" : undefined} />
    {kind !== "unset" && <text y={48} fontSize={136} fontWeight={900} textAnchor="middle" fill={kind === "zero" ? SET : INK}>0</text>}
  </g>
);
const Row: React.FC<{ y: number; at: At; kind: "zero" | "unset"; label: string }> = ({ y, at, kind, label }) => {
  const p = useProgress(at, 16, spring);
  return (
    <>
      <Svg><g opacity={Math.min(1, p)} transform={`translate(0 ${(1 - p) * 30})`}><BoxV x={520} y={y} kind={kind} /></g></Svg>
      <Place x={0} y={y - 44} w={400} style={{ opacity: Math.min(1, p), textAlign: "right", fontSize: 52, fontWeight: 900, color: kind === "zero" ? SET : NONE, lineHeight: 1.3, whiteSpace: "pre-line" }}>{label}</Place>
    </>
  );
};
const CodeBar: React.FC<{ tag: number }> = ({ tag }) => <div style={{ position: "absolute", left: 0, right: 0, top: 0, background: INK, borderRadius: 24, display: "flex", justifyContent: "center" }}><Field type="int32" name="count" n={1} tag={tag} size={68} /></div>;

const Implicit: React.FC = () => {
  const f = useCurrentFrame();
  const imp = useProgress("implicit", 16, spring), same = useProgress("same", 12), q = useProgress("same+8", 16, spring);
  const fall = useProgress("nolabel+30", 50, Easing.in(Easing.cubic));
  const z = useProgress("zero+30", 18), u = useProgress("unset+45", 18), prim = useProgress("prim", 14);
  return (
    <>
      <Appear at={0}><CodeBar tag={0} /></Appear>
      <Place x={560} y={240} w={560} style={{ textAlign: "center", opacity: 1 - fall, transform: `translateY(${fall * 500}px) rotate(${Math.sin(f / 9) * 3 + fall * 50}deg)` }}><Tag size={120} /></Place>
      <Place x={0} y={mix(300, 130, prim)} w={1680} style={{ textAlign: "center", opacity: Math.min(1, Math.max(0, imp)), transform: `scale(${mix(2.4, 1, prim)})` }}><Heading size={64} style={{ color: NONE }}>implicit</Heading></Place>
      <Svg>
        <rect x={535} y={8} width={225} height={102} rx={18} fill="none" stroke={YEL} strokeWidth={10} opacity={prim} />
      </Svg>
      <div style={{ opacity: prim }}>
        <Place x={400} y={215} w={240} style={{ textAlign: "center", fontSize: 44, fontWeight: 700 }}>書く側</Place><Place x={1000} y={215} w={240} style={{ textAlign: "center", fontSize: 44, fontWeight: 700 }}>読む側</Place>
      </div>
      <Row y={390} at="zero" kind="zero" label="0 を入れた" /><Row y={640} at="unset" kind="unset" label={"セットして\nいない"} />
      <Svg>
        <Arrow at="zero+14" from={[670, 390]} to={[960, 390]} width={14} /><Arrow at="unset+30" from={[670, 640]} to={[960, 640]} width={14} />
        <g opacity={z}><BoxV x={1120} y={390} kind="read" /></g><g opacity={u}><BoxV x={1120} y={640} kind="read" /></g>
        <rect x={985} y={280} width={270} height={470} rx={30} fill="none" stroke={YEL} strokeWidth={14} opacity={same} strokeDasharray="30 18" strokeDashoffset={-f * 1.5} />
      </Svg>
      <div style={{ position: "absolute", left: 1290, top: 410, width: 390, textAlign: "center", transform: `scale(${Math.max(0, q)}) rotate(${Math.sin(f / 8) * 3}deg)` }}><Heading size={92}>どっち？</Heading></div>
    </>
  );
};
const Explicit: React.FC = () => {
  const tag = useProgress("add+8", 18, spring);
  return (
    <>
      <CodeBar tag={Math.max(0, tag)} />
      <Place x={400} y={215} w={240} style={{ textAlign: "center", fontSize: 44, fontWeight: 700 }}>書く側</Place><Place x={1000} y={215} w={240} style={{ textAlign: "center", fontSize: 44, fontWeight: 700 }}>読む側</Place>
      <Row y={390} at={-30} kind="zero" label="0 を入れた" /><Row y={640} at={-30} kind="unset" label={"セットして\nいない"} />
      <Svg>
        <Arrow at="check" from={[670, 390]} to={[960, 390]} width={14} color={OPT} /><Arrow at="check+12" from={[670, 640]} to={[960, 640]} width={14} color={OPT} />
      </Svg>
      <Appear at="check+20" style={{ position: "absolute", inset: 0 }}><Svg><BoxV x={1120} y={390} kind="zero" /></Svg></Appear>
      <Appear at="check+32" style={{ position: "absolute", inset: 0 }}><Svg><BoxV x={1120} y={640} kind="unset" /></Svg></Appear>
      <Appear at="diff" kind="pop" style={{ position: "absolute", left: 1260, top: 335, width: 420, textAlign: "center" }}><Heading size={76} style={{ color: SET }}>セット済み</Heading></Appear>
      <Appear at="diff+10" kind="pop" style={{ position: "absolute", left: 1260, top: 590, width: 420, textAlign: "center" }}><Heading size={76} style={{ color: NONE }}>未セット</Heading></Appear>
    </>
  );
};

// ---- 5 ----
const All: React.FC = () => {
  const f = useCurrentFrame();
  const so = useProgress("so", 16), only = useProgress("so+20", 14, spring), no = useProgress("not", 12), noOut = useProgress("every", 8), e0 = useCue("every");
  const t = (i: number) => spring(Math.max(0, Math.min(1, (f - e0 - 14 - i * 16) / 16)));
  return (
    <>
      <div style={{ opacity: 1 - so }}>
        <Place x={140} y={110} w={1400} h={600} style={{ background: CARD, border: `8px solid ${INK}`, borderRadius: 24, padding: "50px 70px", boxSizing: "border-box" }}>
          <div style={{ fontSize: 48, fontWeight: 700, color: NONE }}>公式ドキュメント（protobuf.dev）</div>
          <div style={{ marginTop: 40, fontSize: 78, fontWeight: 900, lineHeight: 1.45 }}>We recommend <Mark at="always">always</Mark> adding the <Tag size={66} /> label for proto3 <Mark at="doc+30" color="#BCD4E2">basic types</Mark>.</div>
        </Place>
      </div>
      <div style={{ opacity: so }}>
        <Panel x={120} y={60} w={1440}>
          <div>message User {"{"}</div>
          <Field type="string" name="name" n={1} tag={Math.max(0, t(0))} />
          <Field type="string" name="nickname" n={2} tag={Math.max(0, only)} hl={noOut < 0.5} />
          <Field type="int32" name="age" n={3} tag={Math.max(0, t(1))} />
          <Field type="bool" name="active" n={4} tag={Math.max(0, t(2))} />
          <div>{"}"}</div>
        </Panel>
        <div style={{ opacity: no * (1 - noOut) }}><Svg><path d="M1250,270 L1430,450 M1430,270 L1250,450" stroke={SET} strokeWidth={34} strokeLinecap="round" /></Svg></div>
        <Svg><Draw at="concl" dur={16} d="M1240,370 L1320,460 L1460,270" color={YEL} width={36} /></Svg>
      </div>
    </>
  );
};

// ---- 6 ----
const Editions: React.FC = () => {
  const f = useCurrentFrame();
  const run = useProgress("catch", 90, Easing.inOut(Easing.quad));
  return (
    <>
      <Svg>
        <line x1={60} x2={1620} y1={640} y2={640} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <Arrow at="catch" from={[385, 310]} to={[490, 310]} width={14} /><Arrow at="catch+10" from={[870, 310]} to={[970, 310]} width={14} />
        <g transform={`translate(${mix(640, 1200, run)} ${560 - Math.abs(Math.sin(f / 4)) * 26 * (f > 0 ? 1 : 0)})`}><circle r={62} fill={SET} /><circle cx={18} cy={-12} r={8} fill="#fff" /><circle cx={42} cy={-12} r={8} fill="#fff" /><path d="M10,18 q16,14 34,0" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      </Svg>
      {["proto2", "proto3"].map((s, i) => <Appear key={s} at={`p23+${25 + i * 20}`} kind="pop" style={{ position: "absolute", left: 20 + i * 490, top: 220 }}><div style={{ width: 350, height: 180, borderRadius: 24, background: CARD, border: `8px solid ${INK}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 72, fontWeight: 700 }}>{s}</div></Appear>)}
      <Appear at="ed" kind="pop" style={{ position: "absolute", left: 1010, top: 180 }}><div style={{ width: 600, height: 260, borderRadius: 30, background: OPT, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 88, fontWeight: 900, lineHeight: 1.2 }}>Protobuf<br />Editions</div></Appear>
    </>
  );
};

export default { scenes: { title: Title, history: History, implicit: Implicit, explicit: Explicit, all: All, editions: Editions } } satisfies VideoDef;
