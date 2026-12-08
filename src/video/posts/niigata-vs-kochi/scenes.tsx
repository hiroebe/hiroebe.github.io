import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Svg, useCue, useProgress } from "../../kit";
import { Ball, Bg, Confetti, DrawPass, Fig, GK, GRASS, GRAY, INK, Keeper, Lineup, Man, NIGHT, Net, OPP, Onward, PAPER, Pitch, Pop, Rays, SKIN, Shot, Star, Txt, US, clamp01, mix, spring, titleCard, withCuts } from "../../football";

const RING: [number, number][] = [[560, 160], [900, 280], [760, 600], [380, 620], [330, 300]];
const M5a: React.FC = () => {
  const f = useCurrentFrame();
  const house = useProgress(4, 18, spring), sink = useProgress("pk+45", 26), bad = useProgress("bad", 70), two = useCue("two");
  const u = (f / 12) % 5, i = Math.floor(u), k = u - i, A = RING[i], B = RING[(i + 1) % 5];
  const bx = mix(A[0], B[0], k), by = mix(A[1], B[1], k), sub = useCue("sub"), r = useProgress("rhythm", 10);
  const flip = (d: number) => clamp01((f - sub - d) / 16);
  return (
    <>
      <Shot at={-10} until="pk"><Bg color={US} /><Svg><Confetti f={f} /><g transform={`translate(840 400) scale(${house})`}><path d="M-380,0 L0,-340 L380,0 H290 V330 H-290 V0 Z" fill="#FFFDF7" stroke={INK} strokeWidth={14} strokeLinejoin="round" /><Ball x={0} y={110} r={140} rot={f * 2} /></g></Svg></Shot>
      <Shot at="pk" until="bad"><Bg color={PAPER} /><Svg>
        <Txt x={840} y={430} s={mix(220, 1, sink)} c={INK}>＝</Txt>
        <Man x={480} y={mix(380, 560, sink)} r={200} name="新潟" /><Man x={1200} y={mix(380, 260, sink)} r={200} color={OPP} name="高知" />
        <Pop at="pk+45" x={840} y={400}><rect x={-130} y={-90} width={260} height={180} rx={24} fill={INK} /><Txt y={46} s={130} c="#fff">PK</Txt></Pop>
      </Svg></Shot>
      <Shot at="bad" until="sub"><Pitch /><Svg>
        <rect x={mix(840, 240, bad)} y={0} width={1680 - mix(840, 240, bad)} height={780} fill={OPP} opacity={0.5} />
        {RING.map(([x, y], n) => <Man key={n} x={x} y={y} r={54} color={OPP} />)}
        {[0, 1, 2, 3].map((n) => <Man key={n} x={mix([480, 620, 600, 460][n], bx, 0.18 + 0.1 * Math.sin(f / 20 + n))} y={mix([330, 350, 480, 470][n], by, 0.18)} r={46} />)}
        <Ball x={bx} y={by - 50} r={30} rot={f * 14} />
        <rect x={-20} y={280} width={30} height={220} fill="#fff" />
        {[0, 1].map((n) => { const p = clamp01((f - two - 30 - n * 22) / 14); return p > 0 && <Ball key={n} x={1260 + n * 260} y={mix(-200, 390, Easing.out(Easing.bounce)(p))} r={110} rot={p * 200} />; })}
      </Svg></Shot>
      <Shot at="sub"><Bg color={NIGHT} /><Svg>
        {[["若月", "小野", 70], ["奥村", "シマブク", 90]].map(([a, b, d], n) => { const p = flip(d as number), q = flip(20 + n * 22), y = 130 + n * 230; return (
          <g key={n}><rect x={340} y={y - 90} width={1000} height={190} rx={30} fill="#0E1322" stroke="#55607A" strokeWidth={8} />
            <g opacity={q}><path d={p < 0.5 ? `M430,${y - 40} h80 l-40,80 Z` : `M430,${y + 40} h80 l-40,-80 Z`} fill={p < 0.5 ? GRAY : US} />
              <g transform={`translate(900 ${y + 45}) scale(1 ${Math.abs(1 - 2 * p)})`}><Txt s={130} c={p < 0.5 ? GRAY : "#FF7A4D"}>{p < 0.5 ? a : b}</Txt></g></g></g>); })}
        {Array.from({ length: 24 }, (_, n) => { const h = mix(10, 60 + 150 * Math.abs(Math.sin(f / 4 + n * 1.3)), r); return <rect key={n} x={60 + n * 66} y={790 - h} width={46} height={h} rx={8} fill={n % 3 ? US : GK} opacity={0.9} />; })}
        {r > 0 && [[160, 300], [1520, 260], [1470, 480]].map(([x, y], n) => <g key={n} transform={`translate(${x} ${y + Math.sin(f / 4 + n) * 24})`}><Txt s={150} c={GK}>♪</Txt></g>)}
      </Svg></Shot>
    </>
  );
};

const Hands: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => { const g = 26 + Math.abs(Math.sin(f / 3)) * 50; return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((s) => <rect key={s} x={s * g - 30} y={-90} width={60} height={180} rx={30} fill={SKIN} stroke={INK} strokeWidth={7} transform={`rotate(${s * 12})`} />)}</g>; };
const M5b: React.FC = () => {
  const f = useCurrentFrame();
  const hand = useProgress("hand", 18, spring), eq = useProgress("draw+44", 14, spring), s0 = useCue("save"), fl = useCue("forget");
  const su = (Math.max(0, f - s0) % 30) / 30, crump = clamp01((f - fl - 30) / 20), toss = clamp01((f - fl - 52) / 26), zap = Math.floor(f / 4) % 2 ? 1 : -1;
  const imp = useProgress("hand+22", 10), h0 = useCue("hand");
  return (
    <>
      <Shot at={-10} until="arai"><Bg color={PAPER} /><Svg>
        {[0, 1].map((n) => <g key={n}><circle cx={1200} cy={570 - n * 290} r={138} fill={OPP} /><Ball x={1200} y={570 - n * 290} r={104} /></g>)}
        {[0, 1].map((n) => { const p = Easing.out(Easing.bounce)(clamp01((f - 14 - n * 18) / 16)); return <g key={n} transform={`translate(480 ${mix(-400, 570 - n * 290, p)})`}><circle r={138} fill={US} /><Ball x={0} y={0} r={104} /></g>; })}
        <g transform={`translate(840 480) scale(${Math.max(0, eq)})`}><Txt s={240}>＝</Txt></g>
      </Svg></Shot>
      <Shot at="arai" until="save"><Pitch /><Svg>
        <Rays x={840} y={380} r0={250} r1={320 + Math.sin(f / 5) * 25} color={GK} n={18} w={18} rot={f * 0.5} /><Man x={840} y={380} r={220} name="新井泰貴" />
        <Pop at="arai+8" x={840} y={720}><rect x={-160} y={-70} width={320} height={130} rx={24} fill={INK} /><Txt y={34} s={84} c="#fff">左SB</Txt></Pop>
        <Pop at="arai+60" x={300} y={380}><circle r={150} fill="#FFFDF7" /><Txt y={50} s={140} c={US}>1G</Txt></Pop><Pop at="arai+76" x={1380} y={380}><circle r={150} fill="#FFFDF7" /><Txt y={50} s={140} c={US}>1A</Txt></Pop>
        <Pop at="arai+92" x={0} y={0}><Hands x={180} y={680} f={f} /><Hands x={1500} y={680} f={f + 4} /><Hands x={1500} y={110} f={f + 2} /></Pop>
      </Svg></Shot>
      <Shot at="save" until="hand"><Bg color={GRASS} /><Bg color={`linear-gradient(${NIGHT} 0 70%, transparent 70%)`} /><Svg><Net /><Keeper x={840} y={460 - Math.sin(su * Math.PI) * 60} up={Math.sin(su * Math.PI)} /><Ball x={mix(840, 840, su)} y={su < 0.5 ? mix(1050, 190, su * 2) : mix(190, -200, su * 2 - 1)} r={mix(90, 46, Math.min(1, su * 2))} rot={f * 20} /></Svg></Shot>
      <Shot at="hand" until="forget"><Bg color={imp > 0 ? "#2A2140" : NIGHT} /><Svg>
        {imp > 0 && [0, 1, 2, 3, 4, 5].map((n) => { const a = (n / 6) * Math.PI * 2 + 0.3, p = (r: number, o: number) => `${720 + Math.cos(a + o) * r},${330 + Math.sin(a + o) * r}`; return <path key={n} d={`M${p(330, 0)} L${p(430, 0.09 * zap)} L${p(500, -0.06 * zap)} L${p(680, 0.05 * zap)}`} stroke={GK} strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />; })}
        <g transform={`translate(${mix(1900, 1000, hand) + (imp > 0 ? zap * 4 : 0)} 360)`}>
          <path d="M190,0 L900,300" stroke={GK} strokeWidth={200} strokeLinecap="round" />
          <g fill="#fff" stroke={INK} strokeWidth={10}><rect x={-60} y={-160} width={310} height={330} rx={100} />{[-140, -60, 20, 100].map((y, n) => <rect key={n} x={-270 + Math.abs(n - 1.2) * 18} y={y - 20} width={290} height={74} rx={37} transform={`rotate(${(1.5 - n) * 7} 0 ${y})`} />)}<rect x={20} y={-270} width={78} height={200} rx={39} transform="rotate(-24 60 -100)" /></g>
        </g>
        <Ball x={mix(-250, 640, imp > 0 ? 1 : clamp01((f - h0) / 22))} y={360} r={130} rot={f * 10 * (1 - imp)} />
      </Svg></Shot>
      <Shot at="forget"><Bg color={PAPER} /><Svg>
        <g transform={`translate(${mix(600, 1300, toss)} ${mix(340, 600, toss) - Math.sin(toss * Math.PI) * 380}) rotate(${toss * 500 + crump * 40}) scale(${mix(1, 0.4, crump)})`} opacity={toss >= 1 ? 0 : 1}>
          {crump < 0.6 ? <><rect x={-250} y={-300} width={500} height={600} rx={12} fill="#fff" stroke={INK} strokeWidth={8} /><Txt y={50} s={150} c={OPP}>PK戦</Txt></> : <path d="M-200,-60 L-120,-190 L30,-160 L160,-200 L220,-40 L180,120 L60,200 L-100,170 L-220,90 Z M-120,-190 L-20,0 L160,-200 M-20,0 L60,200 M-20,0 L-220,90" fill="#fff" stroke={INK} strokeWidth={16} strokeLinejoin="round" />}
        </g>
        <path d={`M1130,480 H1470 L1430,790 H1170 Z`} fill="#8A8678" stroke={INK} strokeWidth={10} strokeLinejoin="round" transform={`rotate(${toss >= 1 ? Math.sin(f / 2) * 2 : 0} 1300 790)`} />
        <path d="M1220,540 L1235,740 M1300,540 V740 M1380,540 L1365,740" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </Svg></Shot>
    </>
  );
};

const Kochi: React.FC = () => <Star name="高知" color={OPP} />;
const Mikado: React.FC = () => { const f = useCurrentFrame(), x = (f * 9) % 1900 - 100; return <><Bg color="#A9CDE6" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} />{[0, 1, 2].map((i) => <line key={i} x1={x - 170} x2={x - 340} y1={500 + i * 60} y2={500 + i * 60} stroke="#fff" strokeWidth={12} strokeLinecap="round" />)}<Fig x={x} y={720 - Math.abs(Math.sin(f / 4)) * 50} name="三門" color={OPP} s={1.6} stride={Math.sin(f / 3) * 60} rot={8} /></Svg></>; };
const Ono: React.FC = () => <DrawPass name="小野" drop />;
const Alone: React.FC = () => <DrawPass name="小野" drop alone />;
const Shima: React.FC = () => { const f = useCurrentFrame(), u = (f % 60) / 60, x = mix(120, 1500, u); return <><Pitch /><Svg>{[[620, 340], [900, 450], [1180, 360]].map(([ox, oy], i) => { const h = clamp01((x - ox + 130) / 200); return <Man key={i} x={ox + h * 60} y={oy + (i % 2 ? 1 : -1) * h * 240} r={70} color={OPP} />; })}{[0, 1, 2].map((i) => <line key={i} x1={x - 160} x2={x - 360} y1={340 + i * 60} y2={340 + i * 60} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}<Man x={x} y={400} r={130} name="シマブク" /><Ball x={x + 160} y={430} r={36} rot={f * 20} /></Svg></>; };
const Header: React.FC = () => { const f = useCurrentFrame(), u = (f % 64) / 64, a = clamp01(u / 0.45), b = clamp01((u - 0.45) / 0.25), j = Math.sin(Math.PI * clamp01((u - 0.2) / 0.5)); return <><Bg color="#A9CDE6" /><Svg><rect x={-120} y={680} width={1920} height={400} fill={GRASS} /><path d="M1420,720 V220 H1760" stroke="#fff" strokeWidth={18} fill="none" /><Fig x={760} y={720 - j * 190} name="モラエス" s={1.4} stride={50} rot={b * 12} /><Ball x={b > 0 ? mix(850, 1580, b) : mix(100, 850, a)} y={b > 0 ? mix(100, 480, b) : mix(40, 100, a) - Math.sin(a * Math.PI) * 60} r={48} rot={f * 12} />{b >= 1 && <Rays x={1580} y={480} r0={70} r1={180} color={GK} n={14} rot={f * 2} />}</Svg></>; };
const Rank: React.FC = () => {
  const up = useProgress("rank1", 50, Easing.inOut(Easing.cubic)), q = useProgress("rank2", 16, spring), f = useCurrentFrame();
  return <><Bg color={PAPER} /><Svg><path d="M120,760 H560 V560 H1120 V360 H1560 V760 Z" fill="#D8D1BF" />{["小野", "シマブク", "落合"].map((n, i) => <Man key={n} x={mix(90 + i * 185, 1020 + i * 220, up)} y={mix(670, i === 0 ? 460 : 260, up) - Math.sin(up * Math.PI) * 160} r={88} name={n} />)}<g transform={`translate(420 290) scale(${Math.max(0, q)}) rotate(${Math.sin(f / 8) * 8})`}><Txt y={110} s={360} c={OPP}>？</Txt></g></Svg></>;
};
const Next: React.FC = () => <Lineup at="line" />;

export default {
  scenes: {
    title: titleCard(5, "新潟", "高知"),
    m5a: withCuts(M5a, [["kochi", "mikado", Kochi], ["mikado", "sub", Mikado], ["ono", "alone", Ono], ["alone", "shima", Alone], ["shima", undefined, Shima]]),
    m5b: withCuts(M5b, [["head", "save", Header]]),
    m5c: withCuts(null, [[-10, "line", Rank], ["line", "next", Next], ["next", undefined, Onward]]),
  },
} satisfies VideoDef;
