import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Center, Code, Draw, Heading, Place, Svg, useCue, useProgress, useTheme, type At } from "../../kit";

// bonsai-sns と揃えた配色。開発=緑 / 本番=藍 / DB=黄土 / エラー=赤
const DEV = "#3F7D58", PROD = "#3B5B8C", DATA = "#D39B2E", NG = "#C4482F", INK = "#20242E", CARD = "#FFFDF7", GRAY = "#A7A393";
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const back = Easing.out(Easing.back(1.6));
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const T: React.FC<{ x: number; y: number; size?: number; color?: string; children: React.ReactNode; opacity?: number; mono?: boolean; anchor?: "start" | "middle" }> = ({ x, y, size = 48, color = INK, children, opacity, mono, anchor = "middle" }) => {
  const t = useTheme();
  return <text x={x} y={y} fontSize={size} fontWeight={900} fill={color} textAnchor={anchor} opacity={opacity} fontFamily={mono ? t.mono : undefined}>{children}</text>;
};
const Fade: React.FC<{ at: At; children: React.ReactNode }> = ({ at, children }) => { const p = useProgress(at, 14); return <g opacity={p}>{children}</g>; };

const ROWS = 12;
/** pos 行目まで読んだ表 */
const Table: React.FC<{ x: number; y: number; w?: number; pos: number; hit?: number; bar?: string }> = ({ x, y, w = 820, pos, hit, bar = NG }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-14} y={-14} width={w + 28} height={ROWS * 58 + 22} rx={18} fill={CARD} stroke={INK} strokeWidth={6} />
    {Array.from({ length: ROWS }, (_, i) => {
      const read = i < pos, h = hit === i;
      return <g key={i}><rect x={0} y={i * 58} width={w} height={50} rx={8} fill={h ? DATA : read ? "#EDC4B6" : "#ECE6D6"} />{[0.04, 0.3, 0.62].map((k, n) => <rect key={n} x={w * k} y={i * 58 + 17} width={w * ([0.14, 0.2, 0.26][n] + ((i * (n + 3)) % 5) * 0.01)} height={16} rx={8} fill={h ? "#fff" : read ? "#C98D7A" : "#C9C2AF"} />)}</g>;
    })}
    {pos >= 0 && pos < ROWS && <rect x={-40} y={pos * 58 - 6} width={w + 80} height={62} rx={12} fill={bar} fillOpacity={0.35} stroke={bar} strokeWidth={8} />}
  </g>
);

const ErrorTag: React.FC<{ at: At; x: number; y: number; size?: number }> = ({ at, x, y, size = 130 }) => (
  <Appear at={at} kind="pop" dur={10} style={{ position: "absolute", left: x, top: y }}><div style={{ background: NG, color: "#fff", fontSize: size, fontWeight: 900, padding: "10px 56px", borderRadius: 24, transform: "rotate(-4deg)" }}>ERROR</div></Appear>
);

const Cyl: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-180,-150 V150 A180,55 0 0 0 180,150 V-150 Z" fill={DATA} /><ellipse cy={-150} rx={180} ry={55} fill="#E6BC62" />{children}</g>
);

const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const s = useCue("scan"), a = useCue("again"), e = useCue("error");
  const n = f < s ? -1 : f < a ? Math.min(ROWS, (f - s) / 6) : f < e + 4 ? Math.min(3, (f - a) / 22) : 3;
  const pos = Math.floor(n), done = f >= s + ROWS * 6 && f < a;
  const err = useProgress("error", 10, back), ag = useProgress("again", 14);
  const shake = f > e && f < e + 16 ? Math.sin(f * 2.4) * 14 : 0;
  return (
    <>
      <Svg>
        <g transform={`translate(${shake} 0)`}><Table x={80} y={50} pos={pos} hit={done || f < s ? ROWS - 1 : undefined} /></g>
        <g opacity={1 - ag}>
          <Fade at="noindex">
            <g transform={`translate(1330 ${150 + Math.sin(f / 12) * 6})`}><path d="M-120,-80 Q-60,-110 0,-80 Q60,-110 120,-80 V90 Q60,60 0,90 Q-60,60 -120,90 Z M0,-80 V90" fill="none" stroke={GRAY} strokeWidth={9} strokeDasharray="20 15" strokeDashoffset={f} /></g>
            <T x={1330} y={320} size={60} color={GRAY}>インデックスなし</T>
          </Fade>
          <Fade at="scan"><T x={1330} y={470} size={56}>読んだ行</T><T x={1330} y={680} size={220} color={NG}>{Math.max(0, pos)}<tspan fontSize={90}>{` / ${ROWS}`}</tspan></T></Fade>
        </g>
        <g opacity={ag}><T x={1330} y={170} size={76} color={DEV}>開発時</T></g>
        <rect x={20} y={285 - (1 - err) * 300} width={940} height={34} rx={12} fill={NG} opacity={clamp(err)} />
      </Svg>
      <ErrorTag at="error" x={1030} y={280} />
    </>
  );
};

const Nobody: React.FC = () => {
  const f = useCurrentFrame();
  const wh = useProgress("whatever", 18);
  const x = -160 + f * 11;
  return (
    <Svg>
      <path d="M-120,700 H1800" stroke={GRAY} strokeWidth={10} />
      <g opacity={1 - wh}>
        <rect x={580} y={130} width={520} height={570} rx={28} fill={PROD} />
        {[0, 1, 2].map((i) => <g key={i}><rect x={620} y={180 + i * 165} width={440} height={120} rx={14} fill={CARD} /><circle cx={670} cy={240 + i * 165} r={18} fill={(f + i * 9) % 40 < 20 ? DEV : GRAY} /></g>)}
        <T x={840} y={425} size={54}>利用者</T><T x={960} y={430} size={76} color={NG}>0</T>
      </g>
      {[0, 1].map((k) => <g key={k} transform={`translate(${x - k * 900} ${640 - Math.abs(Math.sin((f + k * 20) / 10)) * 70}) rotate(${f * 9})`} fill="none" stroke="#9A7B4F" strokeWidth={7}>{[60, 48, 35].map((r, i) => <ellipse key={r} rx={r} ry={r * 0.72} transform={`rotate(${i * 55})`} />)}<circle r={60} /></g>)}
      <g opacity={wh}>
        <g transform="translate(140 10) scale(0.9)"><Table x={0} y={20} w={800} pos={Math.floor(f / 4) % (ROWS + 2)} bar={GRAY} /></g>
        <g transform={`translate(1290 ${350 + Math.sin(f / 14) * 6})`}>
          <circle r={180} fill="#FFDFA8" stroke={INK} strokeWidth={10} /><g stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round"><path d="M-95,-30 h60 M35,-30 h60 M-55,70 q55,40 110,0" /></g>
          <T x={210} y={-130 + Math.sin(f / 10) * 12} size={110} color={PROD}>♪</T>
        </g>
      </g>
    </Svg>
  );
};

const Setting: React.FC<{ y: number; at: At; on: number; label: string; val: string; dim?: number }> = ({ y, at, on, label, val, dim = 0 }) => {
  const p = useProgress(at, 16);
  return (
    <g opacity={p * (1 - dim * 0.65)} transform={`translate(${(1 - p) * -80} ${y})`}>
      <rect x={80} y={0} width={1520} height={210} rx={28} fill={CARD} stroke={INK} strokeWidth={7} />
      <T x={130} y={126} size={58} mono anchor="start">{label}</T>
      <rect x={1180} y={55} width={190} height={100} rx={50} fill={on > 0.5 ? DEV : GRAY} /><circle cx={mix(1230, 1320, on)} cy={105} r={40} fill="#fff" />
      <T x={1490} y={130} size={76} color={on > 0.5 ? DEV : GRAY} mono>{val}</T>
    </g>
  );
};
const Answer: React.FC = () => {
  const f = useCurrentFrame();
  const o1 = useProgress("two+45", 10), o2 = useProgress("two+75", 10), lg = useProgress("large", 14), skip = useProgress("skip", 16), run = useProgress("run", 14), err = useProgress("err", 14);
  const rf = f - useCue("run"), fly = Easing.inOut(Easing.quad)(clamp((rf - 12) / 50)), e = useProgress("err", 24);
  return (
    <>
      <div style={{ opacity: 1 - run }}>
        <Svg>
          <g opacity={1 - lg * 0.6}><Setting y={130} at="two" on={o1} label="disallow_full_table_scans" val="on" /></g>
          <Setting y={430} at="two+12" on={o2} label="large_full_scan_rows" val="0" dim={skip} />
          <rect x={64} y={414} width={1552} height={242} rx={38} fill="none" stroke={DATA} strokeWidth={10} strokeDasharray="30 18" strokeDashoffset={-f * 2} opacity={lg * (1 - skip)} />
          <T x={840} y={70} size={64}>Session Variable</T>
        </Svg>
        <Appear at="ver" kind="left" style={{ position: "absolute", left: 80, top: 680 }}><div style={{ background: DATA, color: INK, fontSize: 60, fontWeight: 900, padding: "8px 40px", borderRadius: 20 }}>v24.3 〜　デフォルト 0</div></Appear>
        <Appear at="skip" kind="pop" style={{ position: "absolute", left: 1070, top: 450 }}><div style={{ border: `12px solid ${NG}`, background: CARD, color: NG, fontSize: 84, fontWeight: 900, padding: "6px 44px", borderRadius: 24, transform: "rotate(-6deg)" }}>指定不要</div></Appear>
      </div>
      <div style={{ opacity: run }}>
        <Svg>
          <Cyl x={1340} y={400}><T x={0} y={0} size={48}>Cockroach</T><T x={0} y={60} size={52}>DB</T></Cyl>
          <Draw at="run+10" dur={24} d="M1060,140 V660" color={DEV} width={34} />
          <g transform={`translate(${mix(260, 800, fly) - e * 480} ${400 + e * 160}) rotate(${-e * 24})`}>
            <rect x={-230} y={-75} width={460} height={150} rx={75} fill={err > 0 ? NG : PROD} /><T x={0} y={22} size={60} color="#fff">フルスキャン</T>
          </g>
        </Svg>
        <ErrorTag at="err" x={420} y={130} />
      </div>
    </>
  );
};

const Entry: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useProgress("split", 24, Easing.inOut(Easing.cubic)), loc = useProgress("local", 20);
  const X = mix(840, 250, loc), dx = mix(0, 330, sp) * (1 - loc), dy = mix(0, 230, sp);
  const box = (label: string, c: string, x: number, y: number, hl: boolean) => (
    <g transform={`translate(${x} ${y})`}>{hl && <rect x={-236} y={-96} width={472} height={192} rx={38} fill="none" stroke={DATA} strokeWidth={10} strokeDasharray="30 18" strokeDashoffset={-f * 2} />}<rect x={-215} y={-75} width={430} height={150} rx={26} fill={c} /><T x={0} y={20} size={52} color="#fff">{label}</T></g>
  );
  return (
    <>
      <Svg>
        <g opacity={1 - loc}>
          <Fade at="entry"><line x1={X} y1={230} x2={X - dx} y2={230 + dy} stroke={INK} strokeWidth={10} /><line x1={X} y1={230} x2={X + dx} y2={230 + dy} stroke={INK} strokeWidth={10} /></Fade>
        </g>
        <Fade at="entry">
          <g opacity={1 - loc}><rect x={X - 250} y={60} width={500} height={180} rx={28} fill={CARD} stroke={INK} strokeWidth={8} /><T x={X} y={172} size={68}>Go アプリ</T></g>
        </Fade>
        <g opacity={sp}>
          {box("本番用", PROD, X - dx, mix(530, 210, loc), false)}
          {box("ローカル開発用", DEV, X + dx, mix(530, 590, loc), loc > 0.5)}
        </g>
        <g opacity={1 - sp}><Fade at="entry+20"><g transform="translate(840 460)"><rect x={-220} y={-75} width={440} height={150} rx={26} fill={GRAY} /><T x={0} y={22} size={42} color="#fff">エントリーポイント</T></g></Fade></g>
        <Arrow at="local+16" from={[500, 590]} to={[590, 590]} color={DEV} width={14} />
        <Fade at="local+10"><path d="M500,210 H1560" stroke={PROD} strokeWidth={10} opacity={0.35} />{loc > 0.5 && [0, 1, 2].map((i) => <circle key={i} cx={500 + ((f * 9 + i * 353) % 1060)} cy={210} r={20} fill={PROD} />)}<T x={1030} y={170} size={60} color={PROD}>そのまま実行</T></Fade>
      </Svg>
      <Place x={620} y={360} style={{ opacity: loc }}>
        <Code at="local+20" size={38} cps={34} code={'q := u.Query()\nq.Add("disallow_full_table_scans", "on")\nq.Add("large_full_scan_rows", "0")\nu.RawQuery = q.Encode()\nos.Setenv("DATABASE_URL", u.String())'} />
      </Place>
    </>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const one = useProgress("one", 16), up = useProgress("one+10", 22, back), not = useProgress("ok+50", 14);
  return (
    <>
      <div style={{ opacity: 1 - one }}>
        <Svg>
          <rect x={120} y={290} width={620} height={220} rx={32} fill={DEV} /><T x={430} y={380} size={68} color="#fff">フルスキャン</T><T x={430} y={465} size={68} color="#fff">じゃない</T>
          <g transform={`translate(1300 ${400 + Math.sin(f / 12) * 6})`}><circle r={190} fill={CARD} stroke={DATA} strokeWidth={24} /><T x={0} y={56} size={160} color={DATA}>OK</T></g>
          <path d="M830,360 H1030 M830,440 H1030" stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <g opacity={not}><Draw d="M990,280 L870,520" at="ok+50" dur={12} color={NG} width={28} /></g>
        </Svg>
      </div>
      <div style={{ opacity: one }}>
        <Svg>
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${330 + i * 340} ${400})`}><rect x={-140} y={-140} width={280} height={280} rx={36} fill="none" stroke={GRAY} strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={f * 0.8} /></g>)}
          <g transform={`translate(670 ${mix(-200, 400, up)}) scale(${1.05 + Math.sin(f / 10) * 0.03})`}><rect x={-140} y={-140} width={280} height={280} rx={36} fill={DEV} /><path d="M0,-95 L85,-60 V5 Q85,70 0,105 Q-85,70 -85,5 V-60 Z" fill="#fff" /><path d="M-38,0 L-8,32 L42,-28" stroke={DEV} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
          <T x={670} y={630} size={60} color={DEV} opacity={clamp(up)}>フルスキャン検出</T>
        </Svg>
      </div>
    </>
  );
};

export default { scenes: { problem: Problem, nobody: Nobody, answer: Answer, entry: Entry, end: End } } satisfies VideoDef;
