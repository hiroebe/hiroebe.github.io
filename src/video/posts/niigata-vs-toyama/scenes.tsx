import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Draw, Heading, Place, Svg, useCue, useProgress } from "../../kit";
import { Ball, Bg, GK, GRASS, GRAY, INK, Keeper, Man, NIGHT, Net, OPP, Pitch, Rays, US, mix, spring, titleCard } from "../../football";

// ---- 1. 敗戦 ----
const Loss: React.FC = () => {
  const f = useCurrentFrame();
  const open = useProgress("scream", 12), lost = useProgress("lost", 14, spring), cry = useProgress("kuyashii", 16);
  const scream = open * (1 - Math.min(1, lost)), shake = Math.sin(f * 1.9) * 12 * Math.max(scream, cry * 0.6);
  const tears = f - useCue("kuyashii");
  return (
    <>
      <Bg color={US} />
      <Bg color={NIGHT} opacity={Math.min(1, lost)} />
      <Svg>
        <Rays x={840} y={380} r0={380 + (f % 12) * 4} r1={mix(380, 900, open)} color="#FFD9C7" n={28} w={18} opacity={scream} />
        {Array.from({ length: 40 }, (_, i) => {
          const y = ((i * 137 + f * (22 + (i % 5) * 3)) % 1150) - 100, x = ((i * 211) % 1960) - 130;
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 60} stroke="#7F9CC4" strokeWidth={5} opacity={Math.min(1, lost) * 0.5} strokeLinecap="round" />;
        })}
        <g transform={`translate(${840 + shake - lost * 330} ${390 + lost * 10})`}>
          <circle r={310} fill="#FFDFA8" stroke={INK} strokeWidth={12} />
          <g stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-170,-130 L-80,-80 L-170,-30" /><path d="M170,-130 L80,-80 L170,-30" />
          </g>
          <ellipse cy={125} rx={mix(70, 105, scream)} ry={mix(16, 125, Math.max(scream, cry * (0.5 + 0.1 * Math.sin(f))))} fill={INK} />
          {tears > 0 && [-1, 1].map((s) => [0, 1, 2, 3].map((k) => {
            const u = ((tears + k * 8) % 32) / 32;
            return <circle key={`${s}${k}`} cx={s * (150 + u * 260)} cy={-30 - 120 * u + 420 * u * u} r={26 * (1 - u * 0.4)} fill="#6FB6F2" opacity={cry} />;
          }))}
        </g>
      </Svg>
      <Appear at="lost" kind="pop" style={{ position: "absolute", left: 960, top: 190 }}><Heading size={340} style={{ color: "#fff", lineHeight: 1 }}>敗戦</Heading></Appear>
    </>
  );
};

// ---- 2. 前半 ----
const PASS: [number, number][] = [[420, 400], [640, 180], [860, 520], [1120, 230], [1300, 560]];
const First: React.FC = () => {
  const f = useCurrentFrame();
  const three = useProgress("three", 14), back = useProgress("back", 14), harsh = useProgress("harsh", 30, spring), iff = useProgress("if", 30);
  const pass = useProgress("back+8", 24), tAt = useCue("three");
  const u = Math.max(0, f / 24) % (PASS.length * 2 - 2), i = Math.floor(u), k = Easing.inOut(Easing.quad)(u - i);
  const idx = (n: number) => (n < PASS.length ? n : PASS.length * 2 - 2 - n);
  const [a, b] = [PASS[idx(i)], PASS[idx(i + 1)]];
  const kick = pass * (1 - iff);
  return (
    <>
      <Pitch />
      <Svg>
        <g opacity={1 - three}>
          <polyline points={PASS.map((p) => p.join(",")).join(" ")} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" />
          {PASS.map(([x, y], n) => <Man key={n} x={x} y={y + Math.sin(f / 12 + n) * 10} r={44} />)}
          {[[700, 400], [960, 320], [1180, 420], [1450, 390]].map(([x, y], n) => <Man key={n} x={x + Math.cos(f / 15 + n) * 16} y={y} r={44} color={OPP} />)}
          <Ball x={mix(a[0], b[0], k)} y={mix(a[1], b[1], k) - 50} rot={f * 12} />
        </g>
      </Svg>
      <Bg color={NIGHT} opacity={three * 0.93 * (1 - back)} />
      <div style={{ opacity: three * (1 - back) }}>
        <Svg>
          {[0, 1, 2].map((n) => {
            const p = Math.max(0, Math.min(1, (f - tAt - 14 - n * 16) / 12));
            return <g key={n} opacity={p > 0 ? 1 : 0}><Ball x={330 + n * 340} y={mix(-300, 280, Easing.out(Easing.bounce)(p))} r={130} rot={n * 40 + p * 120} /></g>;
          })}
        </Svg>
        <Appear at="three+50" kind="pop" style={{ position: "absolute", left: 130, top: 470, width: 1080, textAlign: "center" }}><Heading size={190} style={{ color: "#fff", lineHeight: 1 }}>3<span style={{ fontSize: 110 }}>点差</span></Heading></Appear>
        <Appear at="three+62" kind="pop" style={{ position: "absolute", left: 1290, top: 170 }}><Heading size={230} style={{ color: "#8FB7D6", lineHeight: 1.05 }}>最<br />悪</Heading></Appear>
      </div>
      <div style={{ opacity: back }}>
        <Svg>
          <rect x={0} y={170} width={240} height={440} fill="#fff" opacity={0.08} />
          <g opacity={1 - iff * 0.55}>
            <Draw d="M700,390 L300,390" at="back+8" dur={24} color="#fff" width={8} />
            <Man x={800} y={390} r={90} name="味方" />
            <Man x={190} y={390} r={90} color={GK} name="GK" dark />
            <Ball x={mix(690, 310, kick)} y={390} r={40} rot={-kick * 720} />
          </g>
        </Svg>
        <Appear at="back+30" kind="pop" style={{ position: "absolute", left: 225, top: 120 }}>
          <div style={{ background: "#fff", color: INK, borderRadius: 20, padding: "16px 40px", fontSize: 72, fontWeight: 900 }}>バックパス？</div>
        </Appear>
        <Appear at="harsh" style={{ position: "absolute", left: 960, top: 100 }}>
          <div style={{ width: 660, height: 580, background: "#FFFDF7", borderRadius: 24, textAlign: "center", paddingTop: 28, fontSize: 56, fontWeight: 900, boxSizing: "border-box" }}>判定の厳しさ
            <svg viewBox="0 0 660 440" width={660} height={440}>
              {["#7DB587", GK, US].map((c, n) => {
                const p = (d: number) => `${330 + 230 * Math.cos((d * Math.PI) / 180)},${330 + 230 * Math.sin((d * Math.PI) / 180)}`;
                return <path key={c} d={`M${p(180 + n * 60)} A230,230 0 0 1 ${p(240 + n * 60)}`} stroke={c} strokeWidth={70} fill="none" />;
              })}
              <g transform={`translate(330 330) rotate(${mix(-80, 72, harsh) + Math.sin(f / 2) * 3 * Math.min(1, harsh)})`}><path d="M-16,0 L0,-220 L16,0 Z" fill={INK} /><circle r={30} fill={INK} /></g>
            </svg>
          </div>
        </Appear>
        <Svg>
          <Draw d="M260,620 L790,130" at="if" dur={14} color={US} width={26} />
          <Draw d="M260,130 L790,620" at="if+10" dur={14} color={US} width={26} />
        </Svg>
      </div>
    </>
  );
};

// ---- 3. 後半 ----
const Second: React.FC = () => {
  const f = useCurrentFrame();
  const inn = useProgress("in+18", 34), push = useProgress("push", 40, Easing.inOut(Easing.cubic)), star = useProgress("funaki", 18);
  const w = Math.sin(f / 9) * 10;
  const fx = mix(840, 1080, push), fy = mix(-170, 200, inn), mx = mix(1000, 1260, push), my = mix(-170, 540, inn);
  const ours: [number, number][] = [[300, 220], [300, 560], [480, 390], [620, 200], [640, 600]];
  const opps: [number, number][] = [[900, 390], [980, 180], [1040, 640], [1220, 320], [1300, 500]];
  return (
    <>
      <Pitch />
      <Svg>
        <path d={`M0,0 H${mix(640, 1330, push) + w} L${mix(740, 1440, push) + w},390 L${mix(640, 1330, push) + w},780 H0 Z`} fill="#fff" opacity={0.28} />
        <g opacity={1 - star * 0.75}>
          {ours.map(([x, y], n) => <Man key={n} x={x + push * 480 + w * (n % 2 ? 1 : -1)} y={y} r={42} />)}
          {opps.map(([x, y], n) => <Man key={n} x={mix(x, 1480 + (n % 2) * 110, push) + w * 0.5} y={mix(y, 130 + n * 130, push)} r={42} color={OPP} />)}
          <Man x={mx} y={my + w} r={96} name="モラエス" />
        </g>
        {[150, 390, 630].map((y) => <g key={y} opacity={1 - star}><Arrow at="push" from={[330, y]} to={[740, y]} dur={34} color="#fff" width={16} /></g>)}
      </Svg>
      <Bg color={NIGHT} opacity={star * 0.6} />
      <Svg>
        <Rays x={mix(fx, 840, star)} y={mix(fy, 390, star)} r0={290} r1={290 + star * (190 + Math.sin(f / 5) * 40)} color={GK} rot={f * 0.6} n={20} w={20} opacity={star} />
        <Man x={mix(fx, 840, star)} y={mix(fy, 390, star) - w * (1 - star)} r={mix(96, 250, star)} name="舩木" />
      </Svg>
    </>
  );
};

// ---- 4. 大西 ----
const Onishi: React.FC = () => {
  const f = useCurrentFrame();
  const shine = useProgress("shine+20", 24, spring), type = useProgress("type", 24), fin = useProgress("finally+35", 24, spring);
  const x = mix(840, 1270, type), bob = Math.sin(f / 10) * 8;
  return (
    <>
      <Pitch />
      <Svg>
        <Rays x={x} y={400} r0={250} r1={250 + Math.max(0, shine) * (90 + Math.sin(f / 5) * 25) + fin * 30} color={GK} rot={f * 0.5} n={18} w={20} opacity={Math.min(1, shine)} />
        <Man x={x} y={400 + bob * 0.5} r={mix(150, 220, shine)} name="大西" />
        <g opacity={type}>
          <circle cx={400} cy={400 + bob} r={220} fill="#ffffff22" stroke="#fff" strokeWidth={8} strokeDasharray="28 22" strokeDashoffset={f} />
          <text x={400} y={440 + bob} fontSize={130} fontWeight={900} textAnchor="middle" fill="#fff" opacity={0.65}>大西</text>
          <Rays x={400} y={400 + bob} r0={250} r1={320} color="#fff" n={18} w={8} rot={-f * 0.3} opacity={0.4} />
        </g>
        <Arrow at="finally+20" from={[690, 400]} to={[830, 400]} color="#fff" width={18} />
      </Svg>
      <Appear at="type+10" style={{ position: "absolute", left: 100, top: 10, width: 600, textAlign: "center" }}><Heading size={60} style={{ color: "#fff" }}>なんとなく知ってた姿</Heading></Appear>
      <Appear at="finally+35" kind="pop" style={{ position: "absolute", left: 960, top: -50, width: 540, textAlign: "center" }}><Heading size={84} style={{ color: "#fff", background: INK, borderRadius: 20, padding: "4px 0" }}>ようやく！</Heading></Appear>
    </>
  );
};

// ---- 5. 交代 ----
const MATES: [number, number][] = [[380, 180], [380, 600], [1000, 150], [1060, 620], [1300, 390]];
const Change: React.FC = () => {
  const f = useCurrentFrame();
  const eff = useProgress("effective", 24), out = useProgress("out+20", 44, Easing.inOut(Easing.cubic));
  const drop = useProgress("drop", 14), down = useProgress("drop+22", 36, Easing.inOut(Easing.cubic)), vol = useProgress("volante", 30), dull = useProgress("volante+50", 40);
  const both = useProgress("both", 16), go = useProgress("lose+18", 70, Easing.in(Easing.quad)), bal = useProgress("both+6", 18, spring);
  const link = eff * (1 - out);
  const ox = mix(1300, 700, down), oy = mix(250, 390, down);
  const sway = Math.sin(f / 14) * 14;
  const bx = 840 + sway + go * 220, by = 280 - go * 900;
  return (
    <>
      <Pitch />
      <Svg>
        {MATES.map(([x, y], n) => <line key={n} x1={700} y1={390} x2={mix(700, x, eff)} y2={mix(390, y, eff)} stroke={GK} strokeWidth={12} strokeDasharray="30 20" strokeDashoffset={-f * 3} opacity={link} />)}
        {MATES.map(([x, y], n) => <Man key={n} x={x + Math.sin(f / 13 + n) * 8} y={y} r={44} opacity={n === 4 ? 1 - drop : 1} />)}
        {[0, 1, 2].map((n) => { const u = ((f + n * 18) % 54) / 54; return <circle key={n} cx={700} cy={390} r={110 + u * 220} fill="none" stroke={GK} strokeWidth={8} opacity={link * (1 - u)} />; })}
        <circle cx={700} cy={390} r={106} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="24 18" opacity={out} />
        <Man x={700} y={mix(390, -210, out)} r={106} name="大西" color={out > 0.05 ? "#B4614A" : US} />
        <g opacity={drop}>
          <g opacity={1 - vol}><Draw d="M1230,310 Q980,480 820,410" at="drop+10" dur={34} color="#fff" width={12} /></g>
          <Man x={ox} y={oy} r={106} name="小野" color={US} />
          <Man x={ox} y={oy} r={106} name="小野" color={GRAY} opacity={dull} />
          <Ball x={mix(380, 590, down)} y={mix(570, 440, down)} r={34} rot={down * 500} opacity={1 - dull * 0.6} />
        </g>
      </Svg>
      <Appear at="volante" style={{ position: "absolute", left: 480, top: 520, width: 440, textAlign: "center" }}><Heading size={76} style={{ color: "#fff", opacity: vol }}>ボランチ</Heading></Appear>
      <Bg color="#A9CDE6" opacity={both} />
      <div style={{ opacity: both }}>
        <Svg>
          <path d={`M${bx},${by + 220} Q${bx - 30 + sway},${by + 320} ${mix(840, bx + sway, go > 0 ? 1 : 0)},${go > 0 ? by + 440 : 640}`} stroke={INK} strokeWidth={6} fill="none" />
          <g transform={`translate(${bx} ${by}) scale(${Math.max(0, bal)}) rotate(${sway * 0.4})`}>
            <path d="M-26,235 L0,200 L26,235 Z" fill={US} />
            <ellipse rx={210} ry={215} fill={US} />
            <ellipse cx={-85} cy={-95} rx={38} ry={58} fill="#fff" opacity={0.35} transform="rotate(30 -85 -95)" />
            <text y={-20} fontSize={96} fontWeight={900} fill="#fff" textAnchor="middle">良い</text>
            <text y={85} fontSize={96} fontWeight={900} fill="#fff" textAnchor="middle">展開</text>
          </g>
          {/* 手：離すと指が開く */}
          <g stroke="#FFDFA8" strokeLinecap="round" fill="none">
            <path d="M840,1010 V720" stroke={INK} strokeWidth={130} />
            <path d="M840,1010 V720" strokeWidth={112} />
            {[-1.5, -0.5, 0.5, 1.5].map((n) => <path key={n} d={`M${840 + n * 30},680 L${840 + n * mix(30, 75, Math.min(1, go * 8))},${mix(655, 560 + Math.abs(n) * 20, Math.min(1, go * 8))}`} strokeWidth={36} />)}
            <circle cx={840} cy={690} r={58} fill="#FFDFA8" stroke="none" />
          </g>
        </Svg>
      </div>
    </>
  );
};

// ---- 6. バウマン ----
const KeeperScene: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = useCue("conceded"), s0 = useCue("save"), save = useProgress("save", 10), wall = useProgress("wall", 14), crack = useProgress("wall+10", 40), award = useProgress("award", 14), cup = useProgress("award+4", 22, spring);
  const PER = 22, n = Math.max(0, f - s0), shot = Math.floor(n / PER), u = (n % PER) / PER;
  const side = shot % 2 ? 1 : -1, tx = 840 + side * 400, ty = 425;
  const reach = save * Math.sin(Math.PI * Math.min(1, u * 1.15));
  const hit = Math.min(1, u / 0.45), off = Math.max(0, (u - 0.45) / 0.55);
  const q = Math.sin(f * 1.3) * 5;
  return (
    <>
      <Bg color={GRASS} /><Bg color={`linear-gradient(${NIGHT} 0 70%, transparent 70%)`} />
      <div style={{ opacity: 1 - wall }}>
        <Svg>
          <Net />
          {[[340, 160], [1340, 180], [1320, 600]].map(([x, y], i) => {
            const p = Math.max(0, Math.min(1, (f - c0 - 6 - i * 14) / 10));
            return <Ball key={i} x={mix(840, x, p)} y={mix(1000, y, p)} r={mix(90, 46, p)} rot={p * 300} opacity={p > 0 ? 1 - save * 0.6 : 0} />;
          })}
          <Keeper x={840 + side * 160 * reach} y={460 - 30 * reach} tilt={side * 34 * reach} mouth={save > 0 ? "M-20,-98 h40" : "M-24,-92 q24,-18 48,0"} />
          {save > 0 && <>
            <Ball x={off ? tx + side * off * 620 : mix(840, tx, hit)} y={off ? ty - off * 420 : mix(1050, ty, hit)} r={off ? 46 + off * 30 : mix(100, 46, hit)} rot={n * 20} />
            {off > 0 && <Rays x={tx} y={ty} r0={50 + off * 60} r1={100 + off * 90} color={GK} n={10} opacity={1 - off} />}
          </>}
        </Svg>
      </div>
      <div style={{ opacity: wall * (1 - award) }}>
        <Bg color="#F3EFE4" />
        <Svg>
          <g transform={`translate(${q} ${Math.abs(q)}) rotate(${q * 0.2} 840 150)`}>
            <rect x={290} y={-20} width={1100} height={270} rx={16} fill="#6C7386" stroke={INK} strokeWidth={10} />
            <text x={840} y={185} fontSize={190} fontWeight={900} textAnchor="middle" fill="#fff" letterSpacing={60}>試合</text>
            <g opacity={crack > 0 ? 1 : 0}>
              <Draw d="M420,-20 L470,60 L420,120 L500,190 L470,250" at="wall+10" dur={40} width={12} />
              <Draw d="M1250,250 L1200,170 L1260,100 L1190,40 L1220,-20" at="wall+24" dur={40} width={12} />
            </g>
          </g>
          <Keeper x={840 + q * 0.4} y={530} up={1} mouth="M-26,-98 l13,-8 l13,8 l13,-8 l13,8" />
          <line x1={200} y1={792} x2={1480} y2={792} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => { const p = ((f + i * 13) % 50) / 50; return <rect key={i} x={[440, 520, 1180, 1260][i]} y={260 + p * p * 500} width={30} height={30} fill="#6C7386" transform={`rotate(${p * 200} ${[455, 535, 1195, 1275][i]} ${275 + p * p * 500})`} opacity={1 - p * p} />; })}
        </Svg>
      </div>
      <div style={{ opacity: award }}>
        <Bg color={NIGHT} />
        <Svg>
          <Rays x={840} y={350} r0={360} r1={1200} color="#2B3550" n={24} w={50} rot={f * 0.3} />
          {Array.from({ length: 50 }, (_, i) => <rect key={i} x={((i * 197) % 1900) - 110 + Math.sin(f / 12 + i) * 24} y={((i * 131 + f * (5 + (i % 4))) % 1150) - 110} width={22} height={14} fill={[US, GK, "#fff", "#6FB6F2"][i % 4]} transform={`rotate(${0})`} />)}
          <g transform={`translate(840 330) scale(${Math.max(0, cup)})`}>
            <path d="M-170,-190 H-280 Q-280,0 -110,20 M170,-190 H280 Q280,0 110,20" fill="none" stroke={GK} strokeWidth={34} />
            <path d="M-190,-250 H190 Q190,100 0,120 Q-190,100 -190,-250 Z" fill={GK} />
            <rect x={-30} y={100} width={60} height={110} fill={GK} /><rect x={-150} y={200} width={300} height={60} rx={12} fill={GK} />
            <text y={-60} fontSize={130} fontWeight={900} textAnchor="middle" fill={INK}>2月</text>
          </g>
        </Svg>
        <Appear at="award+14" style={{ position: "absolute", left: 0, top: 640, width: 1680, textAlign: "center" }}><Heading size={96} style={{ display: "inline-block", color: "#fff", background: NIGHT, padding: "0 40px", borderRadius: 20 }}>月間ベストセーブ</Heading></Appear>
      </div>
    </>
  );
};

// ---- 7. 次へ ----
const Ending: React.FC = () => {
  const f = useCurrentFrame();
  const chase = useProgress("chase", 75, Easing.out(Easing.quad)), inc = useProgress("include", 16), fall = useProgress("include+8", 26, Easing.in(Easing.quad)), watched = useProgress("watched", 30, spring), sc = useProgress("scale", 14), tip = useProgress("scale+16", 36, spring), next = useProgress("next", 10), big = useProgress("next", 16, spring);
  const tilt = -13 * tip, rad = (tilt * Math.PI) / 180, arm = 480;
  const L = [840 - arm * Math.cos(rad), 130 - arm * Math.sin(rad)], R = [840 + arm * Math.cos(rad), 130 + arm * Math.sin(rad)];
  return (
    <>
      <Pitch />
      <Svg>
        <rect x={1480} y={-80} width={28} height={1080} fill="#fff" />
        <Man x={mix(700, 1590, chase)} y={390} r={84} color={OPP} name="相手" />
        <Man x={mix(60, 1260, chase)} y={390 + Math.abs(Math.sin(f / 3)) * -14 * (1 - chase)} r={84} name="味方" />
        {[0, 1, 2].map((i) => <line key={i} x1={mix(60, 1260, chase) - 120} x2={mix(60, 1260, chase) - 120 - 160 * (1 - chase) - 60} y1={350 + i * 40} y2={350 + i * 40} stroke="#fff" strokeWidth={10} strokeLinecap="round" />)}
      </Svg>
      <div style={{ opacity: inc }}>
        <Bg color="#F3EFE4" />
        <Svg>
          <Rays x={840} y={420} r0={330} r1={330 + Math.max(0, watched) * (130 + Math.sin(f / 5) * 25)} color={GK} rot={f * 0.5} n={22} w={20} opacity={Math.min(1, watched)} />
          <Ball x={840} y={420} r={200 + 80 * watched} rot={Math.sin(f / 16) * 8 + watched * 72} />
          <g transform={`translate(840 ${mix(-20, 330, fall)})`} opacity={1 - Math.max(0, (fall - 0.85) / 0.15)}>
            <path d="M0,-110 Q80,0 60,50 A62,62 0 0 1 -60,50 Q-80,0 0,-110 Z" fill="#4E9BE0" />
            <text y={56} fontSize={64} fontWeight={900} fill="#fff" textAnchor="middle">悔</text>
          </g>
        </Svg>
      </div>
      <div style={{ opacity: sc }}>
        <Bg color="#F3EFE4" />
        <Svg>
          <path d="M840,130 V760 M680,770 H1000" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke={INK} strokeWidth={20} strokeLinecap="round" />
          <circle cx={840} cy={130} r={30} fill={US} />
          {[L, R].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M0,0 L-190,330 M0,0 L190,330" stroke={INK} strokeWidth={7} /><path d="M-230,330 H230 Q200,390 0,390 Q-200,390 -230,330 Z" fill={INK} />
              {i === 0 ? <Ball x={0} y={215} r={110} /> : <g fill="none" stroke={GRAY} strokeWidth={8} strokeDasharray="18 14"><path d="M-75,120 H75 Q75,250 0,260 Q-75,250 -75,120 Z M0,260 V318 M-55,322 H55" /></g>}
              <text y={460} fontSize={60} fontWeight={900} textAnchor="middle" fill={i ? GRAY : US}>{i ? "虚無な勝利" : "悔しい敗戦"}</text>
            </g>
          ))}
        </Svg>
      </div>
      <div style={{ opacity: next }}>
        <Bg color={US} />
        <Svg>
          <Rays x={840} y={390} r0={420} r1={1300} color="#EC7A58" n={20} w={70} rot={f * 0.8} />
          <circle cx={840} cy={390} r={Math.max(0, big) * (370 + Math.sin(f / 5) * 10)} fill="#FFFDF7" />
          <g transform={`translate(840 390) scale(${Math.max(0, mix(2.4, 1, big))})`}><text y={175} fontSize={480} fontWeight={900} textAnchor="middle" fill={US}>勝</text></g>
          {[0, 1, 2, 3].map((i) => <Ball key={i} x={[130, 360, 1320, 1550][i]} y={[200, 620, 620, 200][i] - Math.abs(Math.sin(f / 8 + i)) * 90} r={70} rot={f * 5} />)}
        </Svg>
      </div>
    </>
  );
};

export default { scenes: { title: titleCard(7, "新潟", "富山"), loss: Loss, first: First, second: Second, onishi: Onishi, change: Change, keeper: KeeperScene, ending: Ending } } satisfies VideoDef;
