import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Draw, Heading, Place, Svg, useCue, useProgress, type At } from "../../kit";

const INK = "#20242E", RED = "#E0502B", BLUE = "#2B6C8F", YEL = "#E5A823", WOOD = "#C98F55", METAL = "#AEB4BD", DARK = "#4A5160", CARD = "#FFFDF7", MUTED = "#8A8678", SKIN = "#FFDFA8", GREEN = "#5E9B6B";
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const spring = Easing.out(Easing.back(1.7)), bounce = Easing.out(Easing.bounce), io = Easing.inOut(Easing.cubic);

const View: React.FC<{ at: At; until?: At; children: React.ReactNode }> = (p) => (
  <Appear at={p.at} until={p.until} kind="fade" dur={10} style={{ position: "absolute", left: 0, top: 0, width: 1680, height: 800 }}>{p.children}</Appear>
);
const T: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; a?: "start" | "middle" | "end"; children: React.ReactNode }> = ({ x, y, s = 48, c = INK, o = 1, a = "middle", children }) => (
  <text x={x} y={y} fontSize={s} fontWeight={900} fill={c} opacity={o} textAnchor={a}>{children}</text>
);
const Tag: React.FC<{ kind: string; name: string; meta: string; price: string }> = ({ kind, name, meta, price }) => (
  <Appear at="item" kind="pop" style={{ position: "absolute", left: 1060, top: -30, width: 620 }}>
    <div style={{ background: CARD, border: `5px solid ${INK}`, borderRadius: 18, padding: "18px 30px", lineHeight: 1.3 }}>
      <span style={{ background: RED, color: "#fff", fontSize: 40, fontWeight: 900, borderRadius: 8, padding: "0 16px" }}>{kind}</span>
      <div style={{ fontSize: 46, fontWeight: 900, marginTop: 10 }}>{name}</div>
      <div style={{ fontSize: 40, fontWeight: 500, display: "flex", justifyContent: "space-between" }}><span>{meta}</span><span style={{ fontWeight: 900, color: RED }}>{price}</span></div>
    </div>
  </Appear>
);

const Laptop: React.FC<{ x: number; y: number; k?: number; children?: React.ReactNode }> = ({ x, y, k = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-100} y={-140} width={200} height={130} rx={8} fill={INK} /><rect x={-91} y={-131} width={182} height={112} rx={3} fill="#7FB2CF" />
    {children}
    <path d="M-124,-12 H124 L114,0 H-114 Z" fill={METAL} stroke={INK} strokeWidth={3} />
  </g>
);
const Screen: React.FC<{ x: number; y: number; w?: number; h?: number; on?: string; children?: React.ReactNode }> = ({ x, y, w = 420, h = 240, on = BLUE, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={INK} /><rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} fill={on} />
    {children}
  </g>
);
const CodeLines: React.FC<{ w: number; h: number; n?: number }> = ({ w, h, n = 6 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => {
    const p = Math.max(0, Math.min(1, ((f + 60) % 150) / 12 - i));
    return <rect key={i} x={-w / 2 + (i % 3) * w * 0.06} y={-h / 2 + (i * h) / n} width={w * (0.4 + ((i * 37) % 50) / 100) * p} height={h / n / 2.4} rx={3} fill="#fff" opacity={0.75} />;
  })}</>;
};
// 椅子（横から。原点は床）。tilt は背もたれの傾き
const Chair: React.FC<{ x: number; y: number; k?: number; tilt?: number; children?: React.ReactNode }> = ({ x, y, k = 1, tilt = 0, children }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M0,-165 V-45 M0,-45 L-100,-24 M0,-45 L100,-24 M0,-45 V-24" stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />
    {[-100, 0, 100].map((v) => <circle key={v} cx={v} cy={-13} r={13} fill={INK} />)}
    <g transform={`rotate(${tilt} 95 -175)`}>
      <path d="M95,-175 L110,-230" stroke={INK} strokeWidth={18} />
      <path d="M92,-235 L122,-445 Q128,-462 148,-455 L160,-450 Q140,-340 128,-230 Z" fill={DARK} stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={100 + i * 5} y1={-255 - i * 32} x2={132 + i * 4} y2={-250 - i * 32} stroke="#8F98AA" strokeWidth={4} />)}
    </g>
    <rect x={-120} y={-192} width={235} height={36} rx={18} fill={DARK} stroke={INK} strokeWidth={6} />
    {children}
  </g>
);
const Sitter: React.FC<{ cross?: number; lean?: number }> = ({ cross = 0, lean = 0 }) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <g transform={`rotate(${lean} 30 -215)`}>
      <path d="M35,-235 V-330" stroke={RED} strokeWidth={90} /><circle cx={30} cy={-430} r={58} fill={SKIN} stroke={INK} strokeWidth={6} />
      <path d="M8,-440 v8 M-8,-405 h18" stroke={INK} strokeWidth={8} /><path d="M30,-330 L-60,-270" stroke={SKIN} strokeWidth={34} />
    </g>
    <path d="M40,-218 L-110,-218 V-30 H-140" stroke={BLUE} strokeWidth={48} opacity={1 - cross} />
    <g opacity={cross}><path d="M70,-220 L-100,-232 L20,-212" stroke={BLUE} strokeWidth={46} /><path d="M0,-222 L100,-228 L-40,-212" stroke="#3E83A8" strokeWidth={40} /></g>
  </g>
);

type RoomP = { pc?: number; mon?: number; kb?: number; arm?: number; e7?: number; chair?: number; lift?: number; split?: number; mx?: number; my?: number; dx?: number; pads?: number; hl?: string; tilt?: number; children?: React.ReactNode };
/** デスク全景。各値は 0=なし 1=設置済み */
const Room: React.FC<RoomP> = ({ pc = 0, mon = 0, kb = 0, arm = 0, e7 = 0, chair = 0, lift = 0, split = 0, mx = 0, my = 0, dx = 0, pads = 0, hl, tilt = 0, children }) => {
  const f = useCurrentFrame();
  const drop = (p: number) => ({ transform: `translate(0 ${(1 - p) * -700})`, opacity: p > 0 ? 1 : 0 });
  const top = -lift - split;
  const hy = 490 - lift;
  return (
    <Svg>
      <line x1={-120} x2={1800} y1={770} y2={770} stroke={INK} strokeWidth={8} />
      <g transform="translate(130 110)" stroke={INK} strokeLinecap="round"><circle r={74} fill={CARD} strokeWidth={8} /><line y2={-34} strokeWidth={10} transform="rotate(60)" /><line y2={-56} strokeWidth={5} stroke={RED} transform={`rotate(${f * 3})`} /></g>
      <g transform={`translate(${dx} 0)`}>
        {/* 元の脚 / 昇降脚 */}
        <g stroke={MUTED} strokeWidth={18} opacity={1 - e7}><line x1={250} x2={250} y1={500} y2={766} /><line x1={1110} x2={1110} y1={500} y2={766} /></g>
        <g opacity={e7} fill={hl === "legs" ? RED : INK}>
          {[360, 1000].map((x) => <g key={x}><rect x={x - 18} y={hy} width={36} height={760 - hy} opacity={0.75} /><rect x={x - 30} y={600} width={60} height={150} /><rect x={x - 100} y={744} width={200} height={22} rx={8} /></g>)}
          <rect x={340} y={hy + 14} width={680} height={18} />
          {[270, 430, 910, 1070].map((x) => <rect key={x} x={x - 22} y={762} width={44} height={12} rx={4} fill={YEL} opacity={pads} />)}
        </g>
        <g transform={`translate(0 ${top})`}>
          <g opacity={arm}><path d={`M930,480 V350 L${mix(930, 680 + mx, 0.5)},${300 + my * 0.3} L${680 + mx},${330 + my}`} fill="none" stroke={DARK} strokeWidth={24} strokeLinejoin="round" /><circle cx={930} cy={350} r={20} fill={INK} /><rect x={900} y={466} width={60} height={56} rx={8} fill={DARK} /></g>
          <g {...drop(mon)}>
            <g opacity={1 - arm} fill={METAL}><rect x={664} y={400} width={32} height={76} /><rect x={600} y={466} width={160} height={14} rx={6} /></g>
            <Screen x={680 + mx} y={310 + my}><CodeLines w={360} h={180} /></Screen>
          </g>
          <g {...drop(pc)}><Laptop x={345} y={480}><g transform="translate(0 -70)"><CodeLines w={150} h={80} n={4} /></g></Laptop></g>
          <g {...drop(kb)}><path d="M570,480 L580,456 H790 L800,480 Z" fill={CARD} stroke={INK} strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={586 + i * 23} y={448 + (Math.floor(f / 5) % 9 === (i * 4) % 9 ? 5 : 0)} width={17} height={12} rx={3} fill={i === 8 ? RED : MUTED} />)}</g>
          <rect x={200} y={480} width={960} height={26} rx={6} fill={hl === "top" ? RED : WOOD} stroke={INK} strokeWidth={5} />
        </g>
      </g>
      <g {...drop(chair)}><Chair x={1420} y={770} tilt={tilt} k={0.95} /></g>
      {children}
    </Svg>
  );
};

// ---- はじめに ----
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const y25 = useProgress("y25+10", 20, spring), y26 = useProgress("y26", 14), write = useProgress("record", 50), desk = useProgress(0, 24, bounce);
  return (
    <>
      <View at={0} until="no"><div style={{ transform: `translateY(${(1 - desk) * -60}px)` }}><Room /></div>
        <Place x={0} y={170} w={1680} style={{ textAlign: "center" }}><Heading size={120}>デスク環境まとめ</Heading></Place></View>
      <View at="no" until="y26">
        <Svg>
          <g transform={`rotate(-3 840 400) translate(0 ${Math.sin(f / 14) * 6})`}>
            <rect x={540} y={30} width={600} height={720} rx={16} fill={CARD} stroke={INK} strokeWidth={8} /><rect x={540} y={30} width={60} height={720} fill={RED} />
            <T x={870} y={150} s={84}>自分用</T>
            {[0, 1, 2, 3, 4].map((i) => { const p = Math.max(0, Math.min(1, write * 5 - i)); return <line key={i} x1={660} x2={660 + 400 * p} y1={260 + i * 95} y2={260 + i * 95} stroke={BLUE} strokeWidth={16} strokeLinecap="round" opacity={p ? 1 : 0} />; })}
            {(() => { const r = Math.min(4, Math.floor(write * 5)), p = Math.min(1, write * 5 - r); const x = 660 + 400 * p, y = 260 + r * 95; return <g transform={`translate(${x} ${y + Math.sin(f) * 4}) rotate(35)`}><path d="M0,0 L-18,-40 V-220 H18 V-40 Z" fill={YEL} stroke={INK} strokeWidth={6} /><path d="M0,0 L-9,-20 H9 Z" fill={INK} /></g>; })()}
          </g>
        </Svg>
      </View>
      <View at="y26">
        <Svg>
          <g transform={`translate(840 400) scale(${mix(0.8, 1, y26)}) rotate(${Math.sin(f / 18) * 1.5})`}>
            <rect x={-420} y={-330} width={840} height={660} rx={30} fill={CARD} stroke={INK} strokeWidth={10} /><path d="M-420,-200 V-300 Q-420,-330 -390,-330 H390 Q420,-330 420,-300 V-200 Z" fill={RED} />
            {[-220, 220].map((x) => <rect key={x} x={x - 16} y={-380} width={32} height={100} rx={16} fill={INK} />)}
            <T x={0} y={170} s={300}>2026</T>
            <g transform={`translate(0 ${mix(-1100, 60, y25)}) rotate(${mix(-30, -4, y25)})`} opacity={y25 ? 1 : 0}><rect x={-400} y={-170} width={800} height={300} fill="#F6E3A6" /><T x={0} y={65} s={230}>2025<tspan fontSize={120}>年版</tspan></T></g>
          </g>
        </Svg>
      </View>
    </>
  );
};

// ---- PC ----
const Pc: React.FC = () => {
  const f = useCurrentFrame();
  const item = useProgress("item", 30, bounce), hype = useProgress("hype", 30), feel = useProgress("feel", 30), buy = useProgress("early", 18, spring), fun = useProgress("fun", 20);
  const apps = [[250, 220], [560, 420], [160, 570], [880, 590], [870, 250], [1340, 570]];
  return (
    <>
      <View at={0} until="m1"><Room pc={item} /></View>
      <View at="m1" until="hype">
        <Svg>
          <Draw d="M120,560 H1560" at="m1" dur={40} width={12} />
          <g opacity={useProgress("m1+12", 12)}><circle cx={480} cy={560} r={28} fill={INK} /><T x={480} y={660} s={60}>2020年11月</T><rect x={370} y={270} width={220} height={220} rx={30} fill={INK} /><T x={480} y={415} s={110} c="#fff">M1</T>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${410 + i * 47},270 v-30 M${410 + i * 47},490 v30`} stroke={INK} strokeWidth={10} />)}</g>
          <g transform={`translate(1100 560) scale(${buy})`}><circle r={28} fill={RED} /><T x={0} y={100} s={60} c={RED}>12月 購入</T><Laptop x={0} y={-60} k={1.3 + Math.sin(f / 8) * 0.03} /></g>
        </Svg>
      </View>
      <View at="hype" until="broke">
        <Svg>
          <T x={60} y={390} s={64} a="start">M1 の性能</T>
          <rect x={60} y={420} width={1560 * hype} height={130} rx={16} fill={RED} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${100 + i * 170},415 q${20 + Math.sin(f / 4 + i) * 12},-40 0,-70 M${100 + i * 170},555`} stroke={YEL} strokeWidth={12} fill="none" strokeLinecap="round" opacity={i * 170 < 1500 * hype && i > 2 ? 1 : 0} />)}
          <T x={60 + 1480 * hype} y={510} s={80} c="#fff" a="end" o={hype}>凄まじい</T>
          <g opacity={useProgress("light", 12)}><T x={60} y={650} s={64} a="start">使っている分</T><rect x={60} y={680} width={20 + 90 * feel + Math.sin(f / 6) * 6} height={100} rx={16} fill={BLUE} /><T x={200} y={755} s={72} c={BLUE} a="start" o={feel}>ちょこっと</T></g>
        </Svg>
      </View>
      <View at="broke" until="now">
        <Svg>
          <Laptop x={1100} y={770} k={1.7} />
          {apps.map(([x, y], i) => {
            const a = Math.sin(f / 5 + i * 2), j = fun * Math.abs(Math.sin(f / 6 + i)) * 70;
            return <g key={i} transform={`translate(${x} ${y - j}) rotate(${a * (3 + fun * 9)})`}><rect x={-125} y={-95} width={250} height={190} rx={18} fill={CARD} stroke={INK} strokeWidth={8} /><rect x={-125} y={-95} width={250} height={44} rx={14} fill={[BLUE, YEL, GREEN][i % 3]} /><path d="M-45,-20 L45,65 M45,-20 L-45,65" stroke={RED} strokeWidth={20} strokeLinecap="round" /></g>;
          })}
        </Svg>
      </View>
      <View at="now"><Room pc={1} /></View>
      <Tag kind="PC" name="MacBook Pro 13 (M1)" meta="2020年12月" price="¥161,800" />
    </>
  );
};

// ---- モニター ----
const Monitor: React.FC = () => {
  const f = useCurrentFrame();
  const item = useProgress("item", 30, bounce), four = useProgress("four", 16), usb = useProgress("usb+10", 16), want = useProgress("want", 14), plus = useProgress("plus+20", 24), ok = useProgress("ok", 16, spring), hdmi = useProgress("hdmi", 10);
  const dpF = f - useCue("dp");
  const N = four > 0.5 ? 44 : 11, S = 560 / N;
  const flick = dpF > 0 && hdmi < 0.5 ? (Math.floor(dpF / 9) % 2 ? "#3A4A58" : BLUE) : BLUE;
  return (
    <>
      <View at={0} until="fine"><Room pc={1} mon={item} /></View>
      <View at="fine" until="usb">
        <Svg>
          <g transform="translate(160 190)">
            <rect x={-10} y={-10} width={580} height={580} fill={INK} /><rect width={560} height={560} fill={CARD} />
            {Array.from({ length: N * N }, (_, k) => { const i = k % N, j = Math.floor(k / N), x = ((i + 0.5) / N) * 2 - 1, y = ((j + 0.5) / N) * 2 - 1; const r = Math.hypot(x, y); const on = (r < 0.9 && r > 0.72) || Math.hypot(x - 0.3, y + 0.22) < 0.13 || Math.hypot(x + 0.3, y + 0.22) < 0.13 || (y > 0.18 && Math.abs(Math.hypot(x, y - 0.05) - 0.42) < 0.09); return on ? <rect key={k} x={i * S} y={j * S} width={S * 0.94} height={S * 0.94} fill={four > 0.5 ? BLUE : MUTED} /> : null; })}
            <rect x={0} y={(f * 6) % 560} width={560} height={6} fill={RED} opacity={0.4} />
          </g>
        </Svg>
        <Appear at="fine" until="four" style={{ position: "absolute", left: 860, top: 420 }}><Heading size={100} style={{ color: MUTED }}>粗い…</Heading></Appear>
        <Appear at="four" kind="pop" style={{ position: "absolute", left: 860, top: 360 }}><Heading size={200} style={{ color: BLUE, lineHeight: 1 }}>4K</Heading><Heading size={100}>27インチ</Heading></Appear>
      </View>
      <View at="usb" until="plus">
        <Svg>
          <Screen x={640} y={440} w={620} h={360} on={DARK} /><rect x={615} y={620} width={50} height={110} fill={METAL} /><rect x={500} y={720} width={280} height={26} rx={8} fill={METAL} />
          {(() => { const p = usb < 1 ? usb : 1 - Math.abs(Math.sin(f / 9)) * 0.25, x = mix(1640, 1060, p); return <g transform={`translate(${x} 480)`}><path d="M130,0 Q300,60 500,-20" stroke={INK} strokeWidth={22} fill="none" /><rect x={0} y={-48} width={140} height={96} rx={18} fill={CARD} stroke={INK} strokeWidth={8} /><rect x={-50} y={-24} width={52} height={48} rx={22} fill={METAL} stroke={INK} strokeWidth={6} /></g>; })()}
          <T x={1240} y={390} s={64} o={usb}>USB Type-C</T>
          <Draw d="M955,410 L1045,550" at="usb+26" dur={8} color={RED} width={20} /><Draw d="M1045,410 L955,550" at="usb+30" dur={8} color={RED} width={20} />
          <g opacity={want}><T x={640} y={475} s={96} c="#fff">…ほしい</T></g>
        </Svg>
      </View>
      <View at="plus" until="bug">
        <Svg>
          <line x1={60} x2={1620} y1={700} y2={700} stroke={INK} strokeWidth={10} />
          <rect x={240} y={480} width={280} height={220} fill={BLUE} /><T x={380} y={450} s={64}>¥36,800</T><T x={380} y={775} s={56}>買ったやつ</T>
          <rect x={880} y={480} width={280} height={220} fill={MUTED} /><rect x={880} y={480 - 120 * plus} width={280} height={120 * plus} fill={RED} /><T x={1020} y={330} s={64} c={RED} o={plus}>+2万円くらい</T><T x={1020} y={775} s={56}>Type-C 対応</T>
          <g transform={`translate(380 590) scale(${ok * (1 + Math.sin(f / 6) * 0.05)})`}><circle r={80} fill={YEL} stroke={INK} strokeWidth={8} /><path d="M-30,-20 v14 M30,-20 v14 M-38,22 q38,40 76,0" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
        </Svg>
      </View>
      <View at="bug">
        <Svg>
          <Laptop x={280} y={740} k={2} />
          <Screen x={1180} y={460} w={720} h={410} on={flick}><g opacity={flick === BLUE ? 1 : 0.15}><CodeLines w={600} h={300} /></g></Screen><rect x={1155} y={665} width={50} height={80} fill={METAL} /><rect x={1030} y={735} width={300} height={22} rx={8} fill={METAL} />
          <Draw d="M482,600 C640,600 680,470 820,470" at="bug" dur={24} color={hdmi > 0.5 ? GREEN : RED} width={20} />
        </Svg>
        <Appear at="dp" until="hdmi" kind="pop" style={{ position: "absolute", left: 130, top: 250 }}><Heading size={84} style={{ color: RED }}>DisplayPort ×</Heading></Appear>
        <Appear at="hdmi+6" kind="pop" style={{ position: "absolute", left: 230, top: 250 }}><Heading size={100} style={{ color: GREEN }}>HDMI ○</Heading></Appear>
      </View>
      <Tag kind="モニター" name="Dell S2721QS" meta="2020年12月" price="¥36,800" />
    </>
  );
};

// ---- キーボード ----
const Board: React.FC<{ arrow: number }> = ({ arrow }) => {
  const f = useCurrentFrame();
  const keys: React.ReactNode[] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) {
    if (r === 4 && c > 4 && c < 9) continue;
    const isA = (r === 3 && c === 13) || (r === 4 && c >= 12), space = r === 4 && c === 4;
    const hit = (Math.floor(f / 6) * 17) % 60 === r * 15 + c && !isA;
    const x = c * 72, y = r * 72 + (hit ? 5 : 0);
    keys.push(<g key={`${r}-${c}`}><rect x={x} y={y} width={space ? 352 : 64} height={64} rx={10} fill={isA && arrow > 0.5 ? RED : hit ? YEL : "#E4DDCB"} stroke={INK} strokeWidth={3} />
      {isA && <text x={x + 32} y={y + 46} fontSize={40} fontWeight={900} textAnchor="middle" fill={arrow > 0.5 ? "#fff" : INK}>{r === 3 ? "↑" : "←↓→"[c - 12]}</text>}</g>);
  }
  return <g><rect x={-24} y={-24} width={1120} height={400} rx={26} fill={CARD} stroke={INK} strokeWidth={8} />{keys}</g>;
};
const Keyboard: React.FC = () => {
  const f = useCurrentFrame();
  const item = useProgress("item", 30, bounce), cap = useProgress("cap", 14), arrow = useProgress("arrow+25", 10), wire = useProgress("wire", 24), cheap = useProgress("cheap", 14, spring), quiet = useProgress("quiet+20", 14), rel = useProgress("release", 4), up = useProgress("up", 30), price = useProgress("price", 16);
  const pf = f - useCue("press"), cyc = ((pf % 40) + 40) % 40;
  const down = cyc < 12 ? cyc / 12 : cyc < 24 ? 1 : Math.max(0, 1 - (cyc - 24) / 4);
  const loud = rel > 0, wp = loud ? Math.max(0, (cyc - 26) / 14) : Math.max(0, Math.min(1, (cyc - 10) / 14));
  return (
    <>
      <View at={0} until="cap"><Room pc={1} mon={1} kb={item} /></View>
      <View at="cap" until="press">
        <Svg>
          <g transform="translate(300 330)"><Board arrow={arrow} /></g>
          <g opacity={cap * (1 - useProgress("arrow", 8))}><rect x={60} y={140} width={880} height={110} rx={16} fill={BLUE} /><T x={500} y={218} s={72} c="#fff">静電容量無接点</T></g>
          <g opacity={wire * (1 - useProgress("quiet", 8))}><path d={`M840,306 C840,${mix(306, 200, wire)} 700,${mix(306, 260, wire)} 640,${mix(306, 80, wire)}`} stroke={INK} strokeWidth={16} fill="none" />
            {[0, 1, 2].map((i) => <path key={i} d={`M${880 - i * 34 + 120},${270 - i * 42} q${60 + i * 34},-${50 + i * 6} ${120 + i * 68},0`} transform="translate(-140 0)" stroke={BLUE} strokeWidth={14} fill="none" strokeLinecap="round" opacity={Math.floor(f / 8) % 4 > i ? 1 : 0.2} />)}</g>
          <g transform={`translate(250 190) scale(${cheap * (1 - useProgress("quiet", 8))}) rotate(-8)`}><path d="M-190,-80 H140 L210,0 L140,80 H-190 Z" fill={YEL} stroke={INK} strokeWidth={8} /><T x={-20} y={28} s={78}>低価格</T></g>
          <g opacity={quiet}><T x={600} y={220} s={100} c={BLUE}>もっと静かに…</T></g>
        </Svg>
      </View>
      <View at="press" until="price">
        <Svg>
          <rect x={300} y={700} width={1000} height={70} rx={12} fill={INK} />
          <path d={`M720,690 ${[0, 1, 2, 3].map((i) => `L${i % 2 ? 720 : 880},${690 - (i + 1) * (40 - down * 22)}`).join(" ")}`} stroke={METAL} strokeWidth={14} fill="none" strokeLinejoin="round" />
          <path d={`M620,${540 + down * 90} L660,${430 + down * 90} H940 L980,${540 + down * 90} Z`} fill={loud && cyc >= 24 ? RED : "#E4DDCB"} stroke={INK} strokeWidth={8} />
          <g transform={`translate(800 ${loud && cyc >= 24 ? 230 : 425 + down * 90})`}><path d="M0,0 V-110" stroke={INK} strokeWidth={96} strokeLinecap="round" transform="translate(0 -44)" /><path d="M0,0 V-110" stroke={SKIN} strokeWidth={82} strokeLinecap="round" transform="translate(0 -44)" /></g>
          {wp > 0 && wp < 1 && [0, 1, 2].slice(0, loud ? 3 : 1).map((i) => [-1, 1].map((s) => { const r = loud ? 260 + i * 100 + wp * 120 : 230 + wp * 20; return <path key={`${i}${s}`} d={`M${800 + s * r * 0.85},${520 - r * 0.5} Q${800 + s * r * 1.15},520 ${800 + s * r * 0.85},${520 + r * 0.3}`} stroke={loud ? RED : MUTED} strokeWidth={loud ? 26 : 8} fill="none" strokeLinecap="round" opacity={1 - wp} />; }))}
          <T x={260} y={190} s={loud ? 120 + (cyc > 24 ? 16 : 0) : 72} c={loud ? RED : MUTED}>{loud ? "カチャッ" : "すっ"}</T>
        </Svg>
      </View>
      <View at="price">
        <Svg>
          <line x1={120} x2={1560} y1={700} y2={700} stroke={INK} strokeWidth={10} />
          <rect x={300} y={700 - 280 * price} width={260} height={280 * price} fill={BLUE} /><T x={430} y={390} s={68} o={price}>¥15,599</T><T x={430} y={775} s={56}>2019年</T>
          <rect x={720} y={700 - 449 * price} width={260} height={449 * price} fill={RED} /><T x={800} y={220} s={68} c={RED} o={price}>¥25,000 とか</T><T x={850} y={775} s={56}>今</T>
          <g transform={`translate(0 ${Math.sin(f / 8) * 10})`} opacity={up}><Arrow at="up" from={[580, 520]} to={[700, 370]} color={RED} width={22} /></g>
        </Svg>
      </View>
      <Tag kind="キーボード" name="NiZ Atom66" meta="2019年11月" price="¥15,599" />
    </>
  );
};

// ---- アーム ----
const ArmScene: React.FC = () => {
  const f = useCurrentFrame();
  const item = useProgress("item", 24), safe = useProgress("safe", 20), plate = useProgress("plate+10", 24, bounce), clamp = useProgress("plate+36", 20), cheap = useProgress("cheap+20", 20, spring), still = useProgress("still+10", 60);
  const sf = f - useCue("safe"), m = safe * (1 - useProgress("thin-12", 10));
  const bend = Math.sin(f / 7) * 10 * (1 - plate);
  return (
    <>
      <View at={0} until="thin"><Room pc={1} mon={1} kb={1} arm={item} mx={Math.sin(sf / 14) * 90 * m} my={-Math.abs(Math.sin(sf / 18)) * 90 * m} /></View>
      <View at="thin" until="still">
        <Svg>
          <rect x={640} y={100} width={130} height={390} fill={DARK} stroke={INK} strokeWidth={8} />
          <path d={`M100,${560} Q700,${560 + 40 + bend} 1500,560`} stroke={INK} strokeWidth={54 } fill="none" opacity={1 - plate} /><path d={`M100,560 Q700,${600 + bend} 1500,560`} stroke={WOOD} strokeWidth={40} fill="none" opacity={1 - plate} />
          <path d="M100,560 H1500" stroke={INK} strokeWidth={54} opacity={plate} /><path d="M104,560 H1496" stroke={WOOD} strokeWidth={40} opacity={plate} />
          <path d="M600,490 H810 V525 H600 Z" fill={DARK} stroke={INK} strokeWidth={8} transform={`translate(0 ${-44 * plate})`} />
          <g transform={`translate(0 ${mix(-500, 0, plate)})`} opacity={plate ? 1 : 0}><rect x={500} y={488} width={410} height={44} rx={8} fill={YEL} stroke={INK} strokeWidth={8} /></g>
          <g opacity={clamp}><rect x={500} y={mix(700, 590, clamp)} width={410} height={44} rx={8} fill={YEL} stroke={INK} strokeWidth={8} /></g>
          <path d="M680,790 V650 M610,645 H750" stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <T x={280} y={500} s={64} o={1 - plate}>薄い…</T><T x={1130} y={470} s={64} c={INK} o={clamp}>補強プレート</T>
        </Svg>
      </View>
      <View at="still">
        <Room pc={1} mon={1} kb={1} arm={1}>
          <g stroke={MUTED} strokeWidth={4} fill="none" opacity={still}><path d="M930,350 L810,310 M930,350 L930,470 M930,350 L840,440" /><path d="M890,337 Q885,375 930,390 M850,323 Q850,405 930,430" /></g>
          {[0, 1, 2].map((i) => { const u = ((f + i * 25) % 75) / 75; return <text key={i} x={920 + u * 90} y={280 - u * 200} fontSize={50 + u * 30} fontWeight={900} fill={BLUE} opacity={1 - u}>Z</text>; })}
        </Room>
        <Svg><g transform={`translate(1390 480) scale(${cheap}) rotate(${Math.sin(f / 9) * 5})`}><path d="M-230,-120 H150 L240,0 L150,120 H-230 Z" fill={YEL} stroke={INK} strokeWidth={8} /><circle cx={165} r={20} fill="#F3EFE4" stroke={INK} strokeWidth={6} /><T x={-50} y={-10} s={56}>もうちょい</T><T x={-50} y={65} s={56}>安いやつ？</T></g></Svg>
      </View>
      <Tag kind="モニターアーム" name="エルゴトロン LX" meta="2021年7月" price="¥12,380" />
    </>
  );
};

// ---- 昇降デスク ----
const DeskScene: React.FC = () => {
  const f = useCurrentFrame();
  const item = useProgress("item", 24), s1 = useProgress("safe", 30, io), s2 = useProgress("safe+50", 30, io), legs = useProgress("legs", 18), top = useProgress("top", 24), top2 = useProgress("top+50", 20, io), heavy = useProgress("heavy", 12), pads = useProgress("slide+10", 16), go = useProgress("slide+28", 50, io);
  const legsOn = legs * (1 - top), strain = heavy * (1 - pads) * Math.sin(f * 1.4) * 3;
  const dx = strain + go * 160, px = 130 + go * 160 + strain;
  return (
    <>
      <Room pc={1} mon={1} kb={1} arm={1} e7={item} lift={(s1 - s2) * 100} split={150 * legs * (1 - top2)} hl={legsOn > 0.3 ? "legs" : top > 0.2 && heavy < 0.2 ? "top" : undefined} dx={dx} pads={pads}>
        <g opacity={heavy} stroke={INK} strokeLinecap="round" fill="none" transform={`translate(${px} 0)`}>
          <circle cx={-10} cy={450} r={44} fill={SKIN} strokeWidth={6} />
          <path d="M-50,610 L-15,510" stroke={RED} strokeWidth={60} /><path d="M-10,530 L80,500" stroke={SKIN} strokeWidth={24} />
          <path d="M-50,620 L10,690 L-20,762 M-50,620 L-90,690 L-150,762" stroke={BLUE} strokeWidth={34} strokeLinejoin="round" />
          {[0, 1].map((i) => { const u = ((f + i * 12) % 24) / 24; return <circle key={i} cx={-60 - u * 50} cy={410 - u * 50 + i * 20} r={11} fill="#4E9BE0" stroke="none" opacity={(1 - u) * (1 - pads)} />; })}
        </g>
        <T x={680} y={690} s={80} c={RED} o={legsOn}>脚だけ購入</T>
        <T x={1380} y={430} s={72} c={RED} o={top * (1 - heavy)}>天板は流用</T>
        <T x={1400} y={540} s={100} c={RED} o={heavy * (1 - pads)}>重い！</T>
        <T x={1450} y={690} s={64} c={INK} o={pads}>カグスベール</T>
        <g opacity={(s1 - s2) > 0.02 ? 1 : 0}><Arrow at="safe" from={[1250, 620]} to={[1250, 400]} color={RED} width={20} /></g>
      </Room>
      <Tag kind="昇降デスク" name="FlexiSpot E7（脚のみ）" meta="2023年11月" price="¥39,900" />
    </>
  );
};

// ---- チェア ----
const ChairScene: React.FC = () => {
  const f = useCurrentFrame();
  const item = useProgress("item", 30, bounce), access = useProgress("access", 14), mer = useProgress("mer", 24, spring), cross = useProgress("cant+10", 16), screw = useProgress("screw", 14), again = useProgress("again", 8), mind = useProgress("mind", 14), lean = useProgress("gata", 12);
  const gf = f - useCue("gata"), af = f - useCue("again");
  const rattle = (n: number) => (n > 8 && n % 34 < 14 ? Math.sin(n * 2.4) * 5 : 0);
  const shaking = lean * (screw < 0.3 ? rattle(gf) : 0) + again * rattle(af + 8) * (1 - mind * 0.6);
  const loud = Math.abs(shaking) > 0.1 && mind < 0.4;
  return (
    <>
      <View at={0} until="rumor"><Room pc={1} mon={1} kb={1} arm={1} e7={1} chair={item} /></View>
      <View at="rumor" until="access">
        <Svg>
          <Chair x={1180} y={770} k={1} />
          {[["安い", 260, 330], ["機能性も良い", 640, 480], ["らしい…", 330, 660]].map(([t, x, y], i) => <Bubble key={i} i={i} x={x as number} y={y as number} t={t as string} />)}
        </Svg>
      </View>
      <View at="access" until="sit">
        <Svg>
          <line x1={-120} x2={1800} y1={770} y2={770} stroke={INK} strokeWidth={8} />
          <g opacity={1 - mer * 0.75}><rect x={1200} y={490} width={400} height={280} fill={MUTED} stroke={INK} strokeWidth={8} /><T x={1400} y={600} s={64} c="#fff">コストコ</T><rect x={1350} y={650} width={100} height={120} fill={INK} /></g>
          <path d="M520,735 H1180" stroke={INK} strokeWidth={12} strokeDasharray="10 34" strokeLinecap="round" strokeDashoffset={-f * 2} opacity={access * (1 - mer)} />
          <Draw d="M790,640 L930,790" at="access+14" dur={10} color={RED} width={24} /><Draw d="M930,640 L790,790" at="access+20" dur={10} color={RED} width={24} />
          <path d="M100,560 L300,400 L500,560 V770 H100 Z" fill={CARD} stroke={INK} strokeWidth={10} /><rect x={250} y={630} width={100} height={140} fill={WOOD} />
          <g transform={`translate(${mix(1300, 650, mer)} ${420 - Math.abs(Math.sin(f / 8)) * 14})`} opacity={mer > 0 ? 1 : 0}><rect x={-150} y={-120} width={340} height={240} rx={12} fill={WOOD} stroke={INK} strokeWidth={8} /><rect x={-10} y={-120} width={60} height={240} fill="#E5C79B" /><T x={20} y={90} s={54}>新品</T><T x={20} y={-30} s={60}>メルカリ</T></g>
        </Svg>
      </View>
      <View at="sit">
        <Svg>
          <line x1={-120} x2={1800} y1={780} y2={780} stroke={INK} strokeWidth={8} />
          <Chair x={560} y={780} k={1.5} tilt={lean * 8 + shaking}>
            <g transform={`translate(0 ${Math.sin(f / 12) * 2})`}><Sitter cross={cross} lean={lean * 8 + shaking * 0.5} /></g>
            <g opacity={screw * (1 - again)} transform={`translate(0 -135) rotate(${Math.sin(f / 6) * 35})`}><circle r={22} fill={YEL} stroke={INK} strokeWidth={5} /><path d="M20,0 H150" stroke={METAL} strokeWidth={20} strokeLinecap="round" /></g>
          </Chair>
          {loud && <><T x={1010} y={420} s={150} c={RED}>ガタッ</T><path d="M850,270 l60,-40 M870,330 l80,-10 M850,210 l30,-60" stroke={RED} strokeWidth={14} strokeLinecap="round" /></>}
        </Svg>
        <Appear at="sit+6" until="agura+20" kind="fade" style={{ position: "absolute", left: 1000, top: 380 }}><Heading size={84}>座り心地：</Heading><Heading size={110} style={{ color: BLUE }}>たぶん良い</Heading></Appear>
        <Appear at="agura+30" until="gata" kind="fade" style={{ position: "absolute", left: 1000, top: 380 }}><Heading size={84}>座り心地：</Heading><Heading size={160} style={{ color: BLUE, lineHeight: 1 }}>？</Heading></Appear>
        <Appear at="screw+20" until="again" kind="pop" style={{ position: "absolute", left: 1000, top: 400 }}><Heading size={100} style={{ color: GREEN }}>しばらく静か</Heading></Appear>
        <Appear at="mind+10" style={{ position: "absolute", left: 1000, top: 400 }}><Heading size={160} style={{ color: BLUE }}>♪〜</Heading></Appear>
      </View>
      <Tag kind="チェア" name="Bayside Furnishings" meta="2021年8月" price="¥16,000くらい" />
    </>
  );
};
const Bubble: React.FC<{ i: number; x: number; y: number; t: string }> = ({ i, x, y, t }) => {
  const f = useCurrentFrame(), p = useProgress(`rumor+${10 + i * 28}`, 16, spring);
  const w = t.length * 68 + 90;
  return <g transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 8}) scale(${p})`}><rect x={-w / 2} y={-64} width={w} height={128} rx={64} fill={CARD} stroke={INK} strokeWidth={7} /><path d={`M${w / 2 - 60},56 l50,44 l-10,-70`} fill={CARD} stroke={INK} strokeWidth={7} /><T x={0} y={24} s={66}>{t}</T></g>;
};

// ---- 締め ----
const Wish: React.FC<{ at: string; no: string; from: [number, number]; children: React.ReactNode }> = ({ at, no, from: [x, y], children }) => {
  const f = useCurrentFrame(), p = useProgress(at, 18, spring), q = useProgress(`${no}+20`, 18);
  return (
    <g opacity={1 - q}>
      {[0.25, 0.5, 0.72].map((k, i) => <circle key={i} cx={mix(x, 1370, k * 0.75)} cy={mix(mix(y, 20, k * 0.75), mix(20, 150, k * 0.75), k * 0.75)} r={10 + i * 8} fill={CARD} stroke={INK} strokeWidth={5} opacity={p > 0.2 ? 1 : 0} />)}
      <g transform={`translate(1370 ${150 + Math.sin(f / 12) * 8 - q * 60}) scale(${p * (1 - q * 0.4)})`}>
        <ellipse rx={310} ry={165} fill={CARD} stroke={INK} strokeWidth={8} strokeDasharray="26 18" />{children}
      </g>
    </g>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  const sat = useProgress("sat", 24, spring);
  return (
    <>
      <Svg>{Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2 + f / 150; return <line key={i} x1={720 + Math.cos(a) * 420} y1={420 + Math.sin(a) * 420} x2={720 + Math.cos(a) * 1500} y2={420 + Math.sin(a) * 1500} stroke={YEL} strokeWidth={50} opacity={Math.min(1, sat) * 0.35} />; })}</Svg>
      <Room pc={1} mon={1} kb={1} arm={1} e7={1} chair={1} pads={1} lift={Math.max(0, sat) * (20 + Math.sin(f / 10) * 14)} tilt={sat * Math.sin(f / 10) * 4}>
        <Wish at="pc" no="pcno" from={[345, 200]}><Laptop x={0} y={45} k={1.1} /><T x={0} y={112} s={50} c={RED}>新しい PC</T></Wish>
        <Wish at="mon" no="monno" from={[860, 240]}><Screen x={0} y={-30} w={250} h={145}><path d="M15,-50 L-25,10 H5 L-15,50 L28,-12 H0 Z" fill={YEL} /></Screen><T x={0} y={105} s={50} c={RED}>USB Type-C</T></Wish>
        <Wish at="kb" no="kbno" from={[780, 430]}><g transform="translate(-150 -75) scale(.28)"><Board arrow={0} /></g><T x={0} y={105} s={50} c={RED}>静かなやつ</T></Wish>
        <g opacity={useProgress("kblike", 10) * (1 - Math.min(1, sat))}><T x={685} y={590} s={56} c={RED}>この配列がいい</T><circle cx={685} cy={468} r={130} fill="none" stroke={RED} strokeWidth={10} transform="translate(685 468) scale(1 .3) translate(-685 -468)" /></g>
      </Room>
      <Appear at="sat" kind="pop" style={{ position: "absolute", left: 960, top: 60, width: 700, textAlign: "center" }}><Heading size={180} style={{ color: RED, lineHeight: 1.1 }}>満足</Heading></Appear>
    </>
  );
};

export default { scenes: { intro: Intro, pc: Pc, monitor: Monitor, keyboard: Keyboard, arm: ArmScene, desk: DeskScene, chair: ChairScene, end: End } } satisfies VideoDef;
