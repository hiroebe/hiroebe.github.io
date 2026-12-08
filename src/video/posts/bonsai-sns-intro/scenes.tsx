import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Center, Draw, Heading, Place, Svg, useCue, useProgress, type At } from "../../kit";

// フロント=緑 / バックエンド=藍 / データ=黄土 / GraphQL=紫紅 / Connect=青緑
const FRONT = "#3F7D58", BACK = "#3B5B8C", DATA = "#D39B2E", GQL = "#B8447E", CON = "#2A8F96", NG = "#C4482F", INK = "#20242E", CARD = "#FFFDF7", GRAY = "#A7A393", WOOD = "#7A5638";
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const back = Easing.out(Easing.back(1.6));
const clamp = (n: number) => Math.max(0, Math.min(1, n));

const T: React.FC<{ x: number; y: number; size?: number; color?: string; anchor?: "start" | "middle" | "end"; children: React.ReactNode; opacity?: number }> = ({ x, y, size = 44, color = INK, anchor = "middle", children, opacity }) => (
  <text x={x} y={y} fontSize={size} fontWeight={900} fill={color} textAnchor={anchor} opacity={opacity}>{children}</text>
);

/** ぽんと現れる箱。左上座標 */
const Node: React.FC<{ x: number; y: number; w: number; h: number; at: At; color: string; label: string; sub?: string; size?: number; solid?: boolean; children?: React.ReactNode }> = ({ x, y, w, h, at, color, label, sub, size = 44, solid = true, children }) => {
  const p = useProgress(at, 16, back);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${0.5 + p * 0.5})`} opacity={clamp(p)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={solid ? color : CARD} stroke={color} strokeWidth={6} />
      <T x={0} y={sub ? -4 : size * 0.36} size={size} color={solid ? "#fff" : color}>{label}</T>
      {sub && <T x={0} y={48} size={40} color={solid ? "#fff" : color}>{sub}</T>}
      {children}
    </g>
  );
};

/** 点が流れ続ける線 */
const Flow: React.FC<{ from: [number, number]; to: [number, number]; at: At; color: string; n?: number; r?: number; both?: boolean; speed?: number }> = ({ from: [x1, y1], to: [x2, y2], at, color, n = 3, r = 12, both, speed = 60 }) => {
  const f = useCurrentFrame(), s = useCue(at), p = useProgress(at, 18);
  if (p === 0) return null;
  return (
    <g>
      <line x1={x1} y1={y1} x2={mix(x1, x2, p)} y2={mix(y1, y2, p)} stroke={color} strokeWidth={8} opacity={0.45} strokeLinecap="round" />
      {p === 1 && Array.from({ length: n }, (_, i) => {
        let u = ((f - s + (i * speed) / n) % speed) / speed;
        if (both && i % 2) u = 1 - u;
        return <circle key={i} cx={mix(x1, x2, u)} cy={mix(y1, y2, u)} r={r} fill={color} />;
      })}
    </g>
  );
};

/** 盆栽。g=0..1 の育ち具合 */
const LEAVES: [number, number, number, number][] = [[-170, -230, 120, 60], [150, -300, 130, 62], [-70, -400, 130, 66], [70, -190, 85, 42], [60, -490, 100, 52], [-250, -290, 80, 42], [240, -240, 78, 40]];
const Bonsai: React.FC<{ x: number; y: number; s?: number; g: number; f: number }> = ({ x, y, s = 1, g, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,0 C-70,-90 90,-150 10,-250 C-20,-300 -70,-340 -50,-400" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(g * 2.5)} fill="none" stroke={WOOD} strokeWidth={44} strokeLinecap="round" opacity={g > 0 ? 1 : 0} />
    <path d="M30,-170 L150,-290 M20,-200 L-160,-230" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(g * 3 - 0.5)} fill="none" stroke={WOOD} strokeWidth={24} strokeLinecap="round" opacity={g > 0.17 ? 1 : 0} />
    {LEAVES.map(([lx, ly, rx, ry], i) => {
      const p = back(clamp((g - 0.2 - i * 0.1) / 0.14));
      return <ellipse key={i} cx={lx + Math.sin(f / 22 + i) * 5} cy={ly} rx={rx * p} ry={ry * p} fill={i % 2 ? "#4F8F66" : FRONT} />;
    })}
    <path d="M-210,0 H210 L170,120 H-170 Z" fill={BACK} /><rect x={-235} y={-16} width={470} height={38} rx={10} fill="#2C466E" />
    <path d="M-120,120 h50 v24 h-50 Z M70,120 h50 v24 h-50 Z" fill="#2C466E" />
  </g>
);

const Phone: React.FC<{ x: number; y: number; w?: number; h?: number; id: string; children?: React.ReactNode }> = ({ x, y, w = 360, h = 700, id, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={48} fill={INK} />
    <clipPath id={id}><rect x={16} y={16} width={w - 32} height={h - 32} rx={34} /></clipPath>
    <g clipPath={`url(#${id})`}><rect width={w} height={h} fill={CARD} />{children}</g>
    <rect x={w / 2 - 45} y={30} width={90} height={18} rx={9} fill={INK} />
  </g>
);

const Feed: React.FC<{ f: number; w?: number }> = ({ f, w = 360 }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => {
      const y = (((i * 175 - f * 1.6) % 1225) + 1225) % 1225 - 170;
      if (i > 6) return null;
      const c = [FRONT, BACK, DATA, GQL, CON, "#7A5638", NG][i];
      return (
        <g key={i} transform={`translate(40 ${y})`}>
          <circle cx={34} cy={40} r={32} fill={c} />
          <rect x={84} y={16} width={w - 220} height={20} rx={10} fill={INK} /><rect x={84} y={52} width={w - 170} height={16} rx={8} fill={GRAY} /><rect x={84} y={82} width={w - 230} height={16} rx={8} fill={GRAY} />
          <line x1={-40} y1={150} x2={w} y2={150} stroke="#E4DDCB" strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

const Pict: React.FC<{ f: number; s?: number }> = ({ f, s = 1 }) => <g transform={`scale(${s})`}><rect x={-60} y={-50} width={120} height={100} rx={10} fill="#CFE4F2" stroke={INK} strokeWidth={5} /><circle cx={28} cy={-18 + Math.sin(f / 12) * 3} r={14} fill={DATA} /><path d="M-56,46 L-20,-8 L8,28 L26,8 L56,46 Z" fill={FRONT} /></g>;

// ---- intro ----
const CHIPS: [string, string, number, number][] = [["React Router", FRONT, 130, 130], ["GraphQL", GQL, 1260, 110], ["Connect", CON, 120, 400], ["パスキー", DATA, 1290, 360], ["PWA", BACK, 1260, 590]];
const Chip: React.FC<{ c: (typeof CHIPS)[number]; i: number; f: number }> = ({ c: [label, color, x, y], i, f }) => {
  const p = useProgress(`lab+${18 + i * 12}`, 20, back);
  const w = label.length * (/[ァ-ン]/.test(label) ? 54 : 31) + 70;
  return <g transform={`translate(${mix(840, x + w / 2, p)} ${mix(250, y + 45, p) + Math.sin(f / 16 + i * 2) * 10})`} opacity={clamp(p * 2)}><rect x={-w / 2} y={-45} width={w} height={90} rx={45} fill={color} /><T x={0} y={17} size={48} color="#fff">{label}</T></g>;
};
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const clone = useProgress("clone", 24), lab = useProgress("lab", 14), tr = useProgress("try", 20);
  return (
    <>
      <div style={{ opacity: 1 - lab }}>
        <Svg>
          <g opacity={1 - clone}><Bonsai x={420} y={620} g={clamp(f / 60)} f={f} /></g>
          <g opacity={clone} transform={`translate(0 ${(1 - clone) * 80})`}><Phone x={240} y={40} id="p1"><Feed f={f} /></Phone></g>
        </Svg>
        <Place x={790} y={230}>
          <Appear at="name"><Heading size={170} style={{ color: FRONT, lineHeight: 1.1 }}>Bonsai<br />SNS</Heading></Appear>
        </Place>
      </div>
      <div style={{ opacity: lab }}>
        <Svg>
          <path d="M760,90 V330 L580,640 Q550,720 640,720 H1040 Q1130,720 1100,640 L920,330 V90" fill={CARD} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
          <path d={`M668,${500 + Math.sin(f / 9) * 6} Q760,${470 + Math.sin(f / 7) * 18} 840,${500} T1012,${500 + Math.sin(f / 9) * 6} L1090,650 Q1110,708 1040,708 H640 Q570,708 590,650 Z`} fill={[CON, GQL, FRONT][Math.floor(f / 24) % 3]} opacity={0.85} />
          <path d="M720,90 H960" stroke={INK} strokeWidth={26} strokeLinecap="round" />
          {Array.from({ length: 9 }, (_, i) => { const u = ((f * (1 + tr) + i * 17) % 70) / 70; return <circle key={i} cx={840 + Math.sin(i * 2.4 + u * 4) * 60} cy={620 - u * 620} r={14 + (i % 3) * 8} fill={[GQL, CON, DATA][i % 3]} opacity={(1 - u) * 0.8} />; })}
          {CHIPS.map((c, i) => <Chip key={i} c={c} i={i} f={f} />)}
        </Svg>
        <Appear at="try" kind="pop" style={{ position: "absolute", left: 110, top: 620 }}><Heading size={110} style={{ color: FRONT }}>実験場</Heading></Appear>
      </div>
    </>
  );
};

// ---- feature ----
const Feature: React.FC = () => {
  const f = useCurrentFrame();
  const ins = useProgress("install", 40, Easing.inOut(Easing.cubic)), rich = useProgress("rich", 24), pk = useProgress("passkey", 16), no = useProgress("nopw", 16), less = useProgress("less", 16, back);
  const unlock = useProgress("passkey+45", 16);
  return (
    <>
      <div style={{ opacity: 1 - pk }}>
        <Svg>
          <g transform="translate(60 130)">
            <rect width={820} height={540} rx={22} fill={CARD} stroke={INK} strokeWidth={8} /><path d="M0,90 H820" stroke={INK} strokeWidth={8} />
            {[50, 90, 130].map((x, i) => <circle key={x} cx={x} cy={46} r={13} fill={[NG, DATA, FRONT][i]} />)}
            <rect x={180} y={22} width={590} height={48} rx={24} fill="#E9E3D3" /><T x={475} y={59} size={36}>bonsaisns.com</T>
            <Bonsai x={410} y={420} s={0.55} g={1} f={f} />
          </g>
          <Arrow at="install" from={[920, 400]} to={[1140, 400]} color={FRONT} width={18} />
          <Phone x={1220} y={50} id="p2">
            <g opacity={1 - rich}>
              {Array.from({ length: 12 }, (_, i) => <rect key={i} x={46 + (i % 3) * 96} y={100 + Math.floor(i / 3) * 110} width={76} height={76} rx={20} fill="#DCD5C3" />)}
            </g>
            <g opacity={rich}><Feed f={f * 1.4} /></g>
          </Phone>
          <g opacity={1 - rich} transform={`translate(${mix(470, 1396, ins)} ${mix(380, 590, ins) - Math.sin(ins * Math.PI) * 180}) scale(${mix(0.2, 1, ins)})`}>
            <rect x={-70} y={-70} width={140} height={140} rx={34} fill={FRONT} opacity={ins > 0 ? 1 : 0} />
            {ins > 0 && <g><path d="M-40,36 H40 L30,58 H-30 Z" fill="#fff" /><circle cx={-18} cy={-8} r={28} fill="#fff" /><circle cx={22} cy={-24} r={24} fill="#fff" /><path d="M0,36 V-10" stroke="#fff" strokeWidth={12} /></g>}
          </g>
        </Svg>
        <Appear at="pwa" style={{ position: "absolute", left: 60, top: 0 }}><Heading size={84} style={{ color: FRONT }}>PWA</Heading></Appear>
      </div>
      <div style={{ opacity: pk }}>
        <Svg>
          {/* 指紋で開く錠 */}
          <g transform={`translate(420 400) scale(${1 + less * 0.06})`}>
            <g transform={`rotate(${-unlock * 28} 110 -60)`}><path d="M-110,-40 V-160 A110,110 0 0 1 110,-160 V-40" fill="none" stroke={INK} strokeWidth={46} /></g>
            <rect x={-210} y={-60} width={420} height={340} rx={40} fill={unlock > 0.5 ? FRONT : DATA} />
            <g fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round">
              {[30, 62, 94].map((r, i) => <path key={r} d={`M${-r},${170 - i * 6} V110 A${r},${r} 0 0 1 ${r},110 V${170 - i * 6}`} />)}
            </g>
            <rect x={-130} y={mix(0, 230, (Math.sin(f / 10) + 1) / 2)} width={260} height={8} rx={4} fill="#fff" opacity={1 - unlock} />
          </g>
          <T x={420} y={775} size={76} color={FRONT}>パスキー</T>
          <g opacity={1 - no * 0.55}>
            <rect x={900} y={320} width={700} height={150} rx={24} fill={CARD} stroke={INK} strokeWidth={8} />
            {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={975 + i * 78} cy={395} r={22} fill={INK} opacity={no > 0 || f % 60 > i * 6 ? 1 : 0.15} />)}
            <T x={1250} y={280} size={64}>パスワード</T>
          </g>
          <Draw d="M880,540 L1620,220" at="nopw" dur={14} color={NG} width={26} />
        </Svg>
        <Appear at="less" kind="pop" style={{ position: "absolute", left: 850, top: 560, width: 800, textAlign: "center" }}><Heading size={110} style={{ color: FRONT }}>パスワードレス</Heading></Appear>
      </div>
    </>
  );
};

// ---- why-name ----
const WhyName: React.FC = () => {
  const f = useCurrentFrame();
  const s = useCue("grow"), e = useCue("not");
  const step = 14, k = Math.max(0, f - s), n = Math.min(16, Math.floor(k / step)), g = Math.min(1, 0.12 + ((n + clamp((k % step) / 8)) / 12) * 0.88);
  const not = useProgress("not", 20);
  return (
    <Svg>
      <Bonsai x={mix(1160, 420, not)} y={620} s={mix(1.15, 1, not)} g={Math.max(0.12, k > 0 ? g : 0.12)} f={f} />
      <g opacity={1 - not}>
        {/* コツコツ打つキーボード */}
        <T x={360} y={190} size={110} color={BACK}>{k > 0 && f < e ? (n % 2 ? "コツ" : "　コツ") : ""}</T>
        <rect x={70} y={290} width={600} height={330} rx={28} fill={BACK} />
        {Array.from({ length: 18 }, (_, i) => {
          const on = k > 0 && (n * 7) % 18 === i && k % step < 8;
          return <rect key={i} x={105 + (i % 6) * 90} y={325 + Math.floor(i / 6) * 90 + (on ? 8 : 0)} width={76} height={76} rx={14} fill={on ? DATA : CARD} />;
        })}
        {k > 0 && k < 200 && [0, 1].map((i) => { const u = ((k + i * 14) % 28) / 28; return <circle key={i} cx={mix(690, 1100, u)} cy={450 - Math.sin(u * Math.PI) * 120} r={18} fill={FRONT} opacity={1 - u * 0.5} />; })}
      </g>
      <g opacity={not} transform={`translate(${(1 - not) * 100} 0)`}>
        <rect x={900} y={90} width={640} height={600} rx={28} fill={CARD} stroke={INK} strokeWidth={8} />
        <circle cx={970} cy={165} r={40} fill={GRAY} /><rect x={1030} y={150} width={260} height={28} rx={14} fill={GRAY} />
        <rect x={940} y={230} width={560} height={360} rx={18} fill="#E1EBDD" /><Bonsai x={1220} y={530} s={0.5} g={1} f={f} />
      </g>
      <Draw d="M930,120 L1510,660" at="not+35" dur={12} color={NG} width={28} />
      <Draw d="M1510,120 L930,660" at="not+45" dur={12} color={NG} width={28} />
    </Svg>
  );
};

// ---- stack ----
const Stack: React.FC = () => {
  const f = useCurrentFrame();
  const spin = useProgress("go", 16, back);
  return (
    <Svg>
      <Node x={20} y={120} w={460} h={380} at="front" color={FRONT} label="" />
      <Appearing at="front"><T x={250} y={210} size={64} color="#fff">フロント</T><T x={250} y={320} size={54} color="#fff">React Router</T><T x={250} y={385} size={54} color="#fff">v7</T><rect x={150} y={415} width={200} height={62} rx={31} fill="#fff" /><T x={250} y={462} size={44} color={FRONT}>SPA</T></Appearing>
      <Flow at="comm+20" from={[500, 220]} to={[910, 220]} color={GQL} n={4} both />
      <Flow at="comm+50" from={[500, 400]} to={[910, 400]} color={CON} n={4} both />
      <Appearing at="comm+20"><T x={705} y={185} size={60} color={GQL}>GraphQL</T></Appearing>
      <Appearing at="comm+50"><T x={705} y={365} size={60} color={CON}>Connect</T></Appearing>
      <Node x={930} y={120} w={300} h={380} at="comm" color={BACK} label="" />
      <Appearing at="comm"><T x={1080} y={210} size={46} color="#fff">バックエンド</T></Appearing>
      <g transform={`translate(1080 350) scale(${Math.max(0, spin)})`}><circle r={100} fill="#fff" /><T x={0} y={34} size={96} color={BACK}>Go</T></g>
      <Arrow at="auth" from={[1240, 220]} to={[1310, 180]} color={DATA} width={9} />
      <Node x={1320} y={100} w={360} h={180} at="auth+6" color={DATA} label="go-webauthn" sub="パスキー" size={46} />
      <Arrow at="hydra" from={[1240, 400]} to={[1310, 430]} color={CON} width={9} />
      <Node x={1320} y={340} w={360} h={180} at="hydra+6" color="#6A5A9C" label="ory/hydra" sub="OAuth 2.0" size={50} />
      <Node x={930} y={580} w={300} h={130} at="img" color={BACK} label="imgproxy" size={54} />
      <ImgFly f={f} />
    </Svg>
  );
};
const Appearing: React.FC<{ at: At; children: React.ReactNode }> = ({ at, children }) => { const p = useProgress(at, 16); return <g opacity={p}>{children}</g>; };
const ImgFly: React.FC<{ f: number }> = ({ f }) => {
  const s = useCue("img+20"), p = useProgress("img+20", 10);
  return <g opacity={p}><path d="M920,645 H250 V510" fill="none" stroke={BACK} strokeWidth={8} opacity={0.35} />{[0, 1].map((i) => { const u = (((f - s) + i * 35) % 70) / 70; return <g key={i} transform={`translate(${mix(880, 260, u)} 645)`}><Pict f={f} s={0.9} /></g>; })}</g>;
};

// ---- graphql ----
const GraphQL: React.FC = () => {
  const f = useCurrentFrame();
  const id = useProgress("id", 16), frag = useProgress("frag", 16), cf = f - useCue("cache");
  const vm = useProgress("vm", 30, Easing.inOut(Easing.cubic));
  const liked = cf > 45;
  const ride = useCue("style+12");
  return (
    <>
      <div style={{ opacity: 1 - id }}>
        <Svg>
          {/* GraphQL のスタイルに「乗る」と楽に進む */}
          <rect x={140} y={580} width={1400} height={130} rx={65} fill={GQL} />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d="M-14,-24 L14,0 L-14,24" transform={`translate(${220 + ((i * 130 + f * 5) % 1250)} 645)`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" strokeLinejoin="round" />)}
          <rect x={620} y={598} width={440} height={94} fill={GQL} /><T x={840} y={673} size={80} color="#fff">GraphQL</T>
          <g transform={`translate(${mix(260, 1380, clamp((f - ride) / 150))} ${mix(-180, 408, Easing.out(Easing.bounce)(clamp(f / 22)))})`}>
            <rect x={-180} y={-190} width={360} height={360} rx={40} fill={FRONT} />
            <T x={0} y={-105} size={60} color="#fff">フロント</T>
            <g transform="translate(0 50) scale(0.62)"><Face x={0} y={0} happy={f > ride + 45} /></g>
          </g>
        </Svg>
      </div>
      <div style={{ opacity: id * (1 - frag) }}>
        <Svg>
          <T x={220} y={70} size={56} color={GQL}>レスポンス</T>
          {[0, 1, 2].map((i) => <Resp key={i} i={i} f={f} />)}
          <Node x={620} y={170} w={430} h={460} at="cache" color={GQL} label="" solid={false} />
          <Appearing at="cache"><T x={835} y={90} size={56} color={GQL}>Apollo Client</T><T x={835} y={145} size={44}>キャッシュ＝状態管理</T></Appearing>
          {[0, 1, 2].map((i) => <g key={i} opacity={clamp((cf - 14 - i * 14) / 10)}><rect x={660} y={210 + i * 135} width={350} height={110} rx={14} fill={i === 1 && liked ? NG : GQL} /><T x={835} y={282 + i * 135} size={48} color="#fff">{`Post:${i + 1}`}</T></g>)}
          <g opacity={clamp((cf - 55) / 12)}>
            <Flow at="cache+58" from={[1070, 400]} to={[1230, 400]} color={GQL} n={2} speed={40} />
          </g>
          <g opacity={clamp((cf - 50) / 12)}><Phone x={1270} y={60} w={340} h={660} id="p3">
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(34 ${100 + i * 180})`}><rect width={272} height={150} rx={16} fill="#EEE8D9" /><rect x={20} y={24} width={180} height={18} rx={9} fill={GRAY} /><rect x={20} y={56} width={140} height={18} rx={9} fill={GRAY} /><T x={236} y={130} size={52} color={i === 1 && cf > 90 ? NG : GRAY}>♥</T></g>)}
          </Phone></g>
        </Svg>
      </div>
      <div style={{ opacity: frag }}>
        <Svg>
          <T x={380} y={70} size={56} color={FRONT}>コンポーネント</T>
          {["Avatar", "Post", "Likes"].map((n, i) => <FragRow key={n} n={n} i={i} vm={vm} />)}
          <Appearing at="vm"><T x={1340} y={70} size={56} color={BACK}>ViewModel</T><rect x={1100} y={110} width={480} height={580} rx={24} fill="none" stroke={BACK} strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={f} /></Appearing>
        </Svg>
      </div>
    </>
  );
};
const Resp: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const a = useProgress(`id+${8 + i * 12}`, 16), fly = useProgress(`cache+${4 + i * 14}`, 18);
  return <g opacity={a * (fly > 0.95 ? 0.35 : 1)}><g transform={`translate(${mix(-60, 0, a)} ${Math.sin(f / 14 + i) * 5})`}><rect x={40} y={170 + i * 160} width={360} height={130} rx={16} fill={CARD} stroke={INK} strokeWidth={6} /><T x={72} y={252 + i * 160} size={46} color={GQL} anchor="start">{`id: ${i + 1}`}</T><rect x={210} y={216 + i * 160} width={150} height={14} rx={7} fill={GRAY} /><rect x={210} y={246 + i * 160} width={110} height={14} rx={7} fill={GRAY} /></g>{fly > 0 && fly < 1 && <circle cx={mix(400, 830, fly)} cy={235 + i * 150} r={26} fill={GQL} />}</g>;
};
const FragRow: React.FC<{ n: string; i: number; vm: number }> = ({ n, i, vm }) => {
  const p = useProgress(`frag+${i * 14}`, 16, back), q = useProgress(`frag+${30 + i * 14}`, 16, back);
  const y = 120 + i * 200, c = [DATA, FRONT, NG][i];
  return (
    <>
      <g opacity={clamp(p)}><rect x={60} y={y} width={300} height={160} rx={20} fill={c} /><T x={210} y={y + 98} size={56} color="#fff">{n}</T></g>
      <g opacity={clamp(q)} transform={`translate(${vm * 650} 0)`}><rect x={mix(330, 480, clamp(q))} y={y + 10} width={400} height={140} rx={20} fill={CARD} stroke={c} strokeWidth={10} /><T x={mix(530, 680, clamp(q))} y={y + 98} size={56} color={c}>{vm > 0.5 ? `${n} の型` : "Fragment"}</T></g>
    </>
  );
};

// ---- connect ----
const Face: React.FC<{ x: number; y: number; happy: boolean }> = ({ x, y, happy }) => (
  <g transform={`translate(${x} ${y})`}><circle r={150} fill="#FFDFA8" stroke={INK} strokeWidth={10} /><g stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round">{happy ? <path d="M-80,-20 q25,-40 50,0 M30,-20 q25,-40 50,0 M-60,40 q60,80 120,0 Z" fill="#fff" /> : <path d="M-60,-30 v20 M60,-30 v20 M-50,65 q30,-30 50,-5 t50,-5 M-85,-75 l50,14 M85,-75 l-50,14" />}</g></g>
);
const APIS = 24;
const Connect: React.FC = () => {
  const f = useCurrentFrame();
  const hmm = useProgress("hmm", 12), conn = useProgress("conn", 18), want = useProgress("want", 14, back), all = useProgress("all", 16), mf = f - useCue("move"), af = f - useCue("all");
  const two = useProgress("two", 24, Easing.inOut(Easing.cubic));
  return (
    <>
      <div style={{ opacity: 1 - all }}>
        <Svg>
          <g transform={`translate(${-conn * 60} 0)`} opacity={1 - conn * 0.5}><Node x={120} y={150} w={460} h={200} at="grpc" color={GRAY} label="gRPC-Web" size={72} /></g>
          <Node x={1100} y={150} w={460} h={200} at="conn" color={CON} label="Connect" size={80} />
          <g transform={`translate(${mix(0, 600, conn)} ${Math.abs(Math.sin(f / 5)) * -30 * want})`}><Face x={740} y={560} happy={want > 0.3} /></g>
          {want > 0 && Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + f / 50; return <line key={i} x1={1330 + Math.cos(a) * 330} y1={250 + Math.sin(a) * 175} x2={1330 + Math.cos(a) * (330 + 60 * want)} y2={250 + Math.sin(a) * (175 + 45 * want)} stroke={DATA} strokeWidth={14} strokeLinecap="round" opacity={Math.sin(a) > 0.4 ? 0 : 1} />; })}
        </Svg>
        <div style={{ position: "absolute", left: 380, top: 440, opacity: hmm * (1 - conn) }}><Heading size={150} style={{ color: GRAY }}>？</Heading></div>
        <Appear at="want" kind="pop" style={{ position: "absolute", left: 1520, top: 450 }}><Heading size={200} style={{ color: NG, lineHeight: 1 }}>！</Heading></Appear>
      </div>
      <div style={{ opacity: all }}>
        <Svg>
          {Array.from({ length: APIS }, (_, i) => {
            const keep = i >= APIS - 2, born = back(clamp((af - i * 1.5) / 12)), fl = clamp((mf - i * 2) / 12);
            const c = !keep && fl > 0.5 ? GQL : CON, sx = keep ? 1 : Math.abs(Math.cos(fl * Math.PI));
            const x = 160 + (i % 8) * 195, y = 190 + Math.floor(i / 8) * 180;
            const beat = 1 + Math.sin(f / 9 - i * 0.5) * 0.04;
            const kx = i === APIS - 2 ? 480 : 1200;
            const X = keep ? mix(x, kx, two) : x, Y = keep ? mix(y, 400, two) : y;
            const W = keep ? mix(160, 560, two) : 160, H = keep ? mix(140, 260, two) : 140;
            return <g key={i} transform={`translate(${X} ${Y}) scale(${(keep ? born : born * sx) * beat} ${born * beat})`} opacity={keep ? 1 : 1 - two}><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={c} />{keep && <T x={0} y={30} size={88} color="#fff" opacity={two}>{i === APIS - 2 ? "WebAuthn" : "Web Push"}</T>}</g>;
          })}
          <RestRing f={f} two={two} />
          <g opacity={1 - two}><T x={240} y={50} size={72} color={CON}>Connect</T></g>
          <Appearing at="move"><g opacity={1 - two}><Arrow at="move" from={[440, 26]} to={[560, 26]} width={12} /><T x={760} y={50} size={72} color={GQL}>GraphQL</T></g></Appearing>
          <T x={840} y={170} size={88} color={CON} opacity={two}>Connect</T>
        </Svg>
      </div>
    </>
  );
};
const RestRing: React.FC<{ f: number; two: number }> = ({ f, two }) => { const p = useProgress("rest", 14); return <rect x={1228} y={460} width={404} height={180} rx={30} fill="none" stroke={DATA} strokeWidth={12} strokeDasharray="30 18" strokeDashoffset={-f * 2} opacity={p * (1 - two)} />; };

// ---- pwa ----
const Pwa: React.FC = () => {
  const f = useCurrentFrame();
  const power = useProgress("power+20", 40), fl = useProgress("flutter", 40), ap = useProgress("apple", 50), lack = useProgress("lack", 14), web = useProgress("web", 16), fun = useProgress("fun", 18, back);
  const lv = 0.9 - power * 0.6 + fl * 0.3 - ap * 0.5;
  const c = lv > 0.5 ? FRONT : lv > 0.3 ? DATA : NG;
  const blink = lack > 0 ? 0.5 + 0.5 * Math.abs(Math.sin(f / 4)) : 1;
  return (
    <>
      <div style={{ opacity: 1 - web }}>
        <Svg>
          <T x={420} y={90} size={72}>パワー</T>
          <rect x={150} y={140} width={540} height={280} rx={36} fill={CARD} stroke={INK} strokeWidth={16} /><rect x={704} y={220} width={40} height={120} rx={14} fill={INK} />
          <rect x={180} y={170} width={480 * Math.max(0.04, lv)} height={220} rx={16} fill={c} opacity={blink} />
          <Steps x={920} f={f} />
          <g transform="translate(250 590)"><Appearing at="flutter"><rect x={-150} y={-60} width={370} height={130} rx={24} fill={FRONT} /><T x={35} y={24} size={56} color="#fff">＋ 実装</T></Appearing></g>
          <g transform="translate(660 590)"><Appearing at="apple"><rect x={-150} y={-60} width={370} height={130} rx={24} fill={NG} /><T x={35} y={24} size={56} color="#fff">− 費用</T></Appearing></g>
        </Svg>
      </div>
      <div style={{ opacity: web }}>
        <Svg>
          {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2 + f / 70; return <line key={i} x1={840 + Math.cos(a) * 420} y1={390 + Math.sin(a) * 420} x2={840 + Math.cos(a) * (420 + 130 * fun)} y2={390 + Math.sin(a) * (420 + 130 * fun)} stroke={DATA} strokeWidth={18} strokeLinecap="round" opacity={clamp(fun)} />; })}
          <g transform={`rotate(${Math.sin(f / 10) * 5 * fun} 840 400)`}><Phone x={650} y={20} w={380} h={740} id="p4"><Feed f={f * 2.2} w={380} /></Phone></g>
          {([["パスキー", DATA, 230, 190], ["PWA", FRONT, 1430, 210], ["Web Push", CON, 1430, 560], ["GraphQL", GQL, 250, 560]] as const).map(([l, col, x, y], i) => <WebChip key={l} l={l} c={col} x={x} y={y + Math.sin(f / 13 + i * 2) * 14} i={i} />)}
        </Svg>
      </div>
    </>
  );
};
const WebChip: React.FC<{ l: string; c: string; x: number; y: number; i: number }> = ({ l, c, x, y, i }) => { const p = useProgress(`web+${8 + i * 10}`, 16, back); return <g transform={`translate(${x} ${y}) scale(${Math.max(0, p)})`}><rect x={-180} y={-60} width={360} height={120} rx={60} fill={c} /><T x={0} y={22} size={62} color="#fff">{l}</T></g>; };
/** 公開までの階段。途中で止まる */
const Steps: React.FC<{ x: number; f: number }> = ({ x, f }) => {
  const climb = useProgress("flutter+20", 40), slip = useProgress("lack", 24, Easing.out(Easing.bounce)), show = useProgress("power", 16);
  const k = climb - slip, px = x + 70 + k * 190, py = 600 - Math.round(k) * 130;
  return (
    <g opacity={show}>
      <path d={`M${x},660 h190 v-130 h190 v-130 h190 v-130 h150 v390 Z`} fill="#D8D1BF" />
      <T x={x + 95} y={720} size={46}>いま</T><T x={x + 285} y={720} size={46}>実装</T><T x={x + 560} y={720} size={46}>公開</T>
      <path d={`M${x + 645},270 V90 L${x + 750},135 L${x + 645},180`} fill={FRONT} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <g transform={`translate(${px} ${py + Math.sin(f / 8) * 4}) rotate(${-slip * 12})`}><circle cy={-60} r={42} fill="#FFDFA8" stroke={INK} strokeWidth={7} /><rect x={-38} y={-16} width={76} height={70} rx={26} fill={BACK} /></g>
    </g>
  );
};

// ---- deploy ----
const Group: React.FC<{ x: number; y: number; w: number; h: number; at: At; color: string; label: string }> = ({ x, y, w, h, at, color, label }) => {
  const p = useProgress(at, 20);
  return <g opacity={p}><rect x={x} y={y} width={w} height={h} rx={28} fill={color} fillOpacity={0.12} stroke={color} strokeWidth={5} strokeDasharray="18 12" /><T x={x + 24} y={y - 16} size={44} color={color} anchor="start">{label}</T></g>;
};
const Deploy: React.FC = () => {
  const f = useCurrentFrame();
  const CF = "#C97A2B", free = useProgress("free", 16), cdb = useProgress("cdb", 16, back), hy = useProgress("hydra", 22, Easing.in(Easing.cubic));
  const bug = Math.sin(f / 2) * 8 * free;
  return (
    <>
      <Svg>
        <Appearing at="cdn"><circle cx={70} cy={360} r={40} fill={INK} /><path d="M0,490 Q0,415 70,415 Q140,415 140,490 Z" fill={INK} /><T x={70} y={550} size={40}>User</T></Appearing>
        <Group x={200} y={70} w={490} h={650} at="cdn" color={CF} label="Cloudflare" />
        <Flow at="cdn+20" from={[150, 420]} to={[222, 420]} color={CF} n={1} speed={40} />
        <Node x={230} y={330} w={180} h={180} at="cdn+10" color={CF} label="CDN" size={60} />
        <Flow at="workers+14" from={[330, 325]} to={[425, 240]} color={FRONT} n={2} />
        <Node x={430} y={110} w={240} h={200} at="workers" color={FRONT} label="Workers" sub="SPA" size={50} />
        <Group x={770} y={70} w={570} h={650} at="run" color={BACK} label="Google Cloud" />
        <Group x={800} y={160} w={510} h={200} at="run+14" color={BACK} label="Cloud Run" />
        <Group x={800} y={500} w={230} h={190} at="run+24" color={BACK} label="Cloud Run" />
        <Flow at="api+10" from={[675, 220]} to={[798, 245]} color={GQL} n={3} />
        <Node x={820} y={180} w={260} h={160} at="api" color={BACK} label="API" sub="サーバー" size={60} />
        <g transform={`translate(${(1 - hy) * 300} 0)`} opacity={hy}><rect x={1084} y={180} width={208} height={160} rx={18} fill="#6A5A9C" /><T x={1188} y={274} size={37} color="#fff">ory/hydra</T></g>
        {hy === 1 && <HydraSpark />}
        <Node x={805} y={520} w={220} h={150} at="img" color={BACK} label="imgproxy" size={40} />
        <Flow at="img+16" from={[415, 440]} to={[805, 590]} color={CF} n={4} />
        <Node x={1110} y={500} w={210} h={190} at="gcs" color={DATA} label="" />
        <Appearing at="gcs"><g transform="translate(1215 565)"><Pict f={f} s={0.8} /></g><T x={1215} y={670} size={40} color="#fff">Storage</T></Appearing>
        <Flow at="gcs+16" from={[1020, 595]} to={[1104, 595]} color={DATA} n={2} speed={50} />
        <Flow at="gcs+26" from={[1190, 365]} to={[1210, 494]} color={DATA} n={2} />
        <Flow at="cdb+14" from={[1315, 260]} to={[1412, 260]} color={DATA} n={2} speed={50} />
        <g transform={`translate(${1545 + bug} 250) rotate(${bug * 0.4}) scale(${Math.max(0, cdb)})`}>
          <g stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" opacity={free}>
            <path d={`M-30,-100 Q-60,${-180 + bug} -110,-190 M30,-100 Q60,${-180 - bug} 110,-190`} />
            {[-40, 20, 80].map((y) => <path key={y} d={`M-125,${y} l-28,${16 + bug} M125,${y} l28,${16 - bug}`} />)}
          </g>
          <path d="M-125,-80 V100 A125,36 0 0 0 125,100 V-80 Z" fill={DATA} /><ellipse cy={-80} rx={125} ry={36} fill="#E6BC62" />
          <T x={0} y={14} size={40} color={INK}>Cockroach</T><T x={0} y={66} size={44} color={INK}>DB</T>
        </g>
        <Appearing at="cdb+20"><T x={1545} y={450} size={44}>Serverless</T></Appearing>
        <g opacity={free}><rect x={1425} y={475} width={240} height={76} rx={38} fill={FRONT} /><T x={1545} y={530} size={46} color="#fff">無料枠 大</T></g>
        <Node x={1380} y={600} w={300} h={84} at="tf" color="#6A5A9C" label="Terraform" size={46} solid={false} />
        <Node x={1380} y={704} w={300} h={84} at="ga" color={INK} label="GitHub Actions" size={36} solid={false} />
      </Svg>
    </>
  );
};
const HydraSpark: React.FC = () => { const p = useProgress("hydra+22", 14); return <g opacity={1 - p}>{[130, 180, 260, 340, 390].map((y, i) => <circle key={i} cx={1082 + (i % 2 ? -1 : 1) * p * 70} cy={260 + (y - 260) * (0.4 + p)} r={12} fill={DATA} />)}</g>; };

// ---- end ----
const End: React.FC = () => {
  const f = useCurrentFrame();
  const ts: [string, string, number, number][] = [["GraphQL", GQL, -260, -330], ["パスキー", DATA, 200, -400], ["Connect", CON, -110, -520], ["PWA", BACK, 300, -220]];
  return (
    <Svg>
      <Bonsai x={840} y={650} s={1.1} g={Math.min(1, 0.5 + f / 70)} f={f} />
      <Draw d="M360,814 H1320" at={4} width={10} />
      {ts.map(([l, c, x, y], i) => <EndDoc key={l} l={l} c={c} i={i} x={[170, 1290, 250, 1230][i]} y={[70, 90, 400, 430][i] + Math.sin(f / 18 + i) * 10} ox={840 + x * 0.6} oy={650 + y} />)}
    </Svg>
  );
};
const EndDoc: React.FC<{ l: string; c: string; i: number; x: number; y: number; ox: number; oy: number }> = ({ l, c, i, x, y, ox, oy }) => {
  const p = useProgress(`topics+${i * 10}`, 26, back);
  return <g transform={`translate(${mix(ox, x + 100, p)} ${mix(oy, y + 120, p)}) scale(${Math.max(0, p)})`} opacity={clamp(p)}><rect x={-150} y={-120} width={300} height={240} rx={18} fill={CARD} stroke={c} strokeWidth={8} /><T x={0} y={-30} size={56} color={c}>{l}</T>{[20, 50, 80].map((yy, k) => <rect key={yy} x={-110} y={yy} width={[220, 190, 130][k]} height={14} rx={7} fill={GRAY} />)}</g>;
};

// ---- 見出し ----
const title = (big: string, color: string, why = false): React.FC => () => {
  const f = useCurrentFrame(), p = useProgress(6, 24);
  return (
    <Center>
      <Svg>{Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + f / 60; return <circle key={i} cx={840 + Math.cos(a) * 760} cy={400 + Math.sin(a) * 360} r={30} fill={color} opacity={0.5 * p} />; })}</Svg>
      <Appear at={2} kind="pop">{why && <Heading size={110}>Why</Heading>}<Heading size={200} style={{ color, lineHeight: 1.1 }}>{big}</Heading><div style={{ height: 14, borderRadius: 7, background: color, width: `${p * 100}%`, marginTop: 24 }} /></Appear>
    </Center>
  );
};

export default { scenes: { intro: Intro, feature: Feature, "why-name": WhyName, "title-stack": title("技術構成", FRONT), stack: Stack, "title-graphql": title("GraphQL?", GQL, true), graphql: GraphQL, "title-connect": title("Connect?", CON, true), connect: Connect, "title-pwa": title("PWA?", FRONT, true), pwa: Pwa, "title-deploy": title("デプロイ構成", BACK), deploy: Deploy, end: End } } satisfies VideoDef;
