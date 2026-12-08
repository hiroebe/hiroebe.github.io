import avatarT from "../started-personal-blog/avatar-t.png?url";
import avatar from "../started-personal-blog/avatar.png?url";
import React from "react";
import { Easing, Img, useCurrentFrame } from "remotion";
import type { VideoDef } from "../../Movie";
import { Appear, Arrow, Code, Draw, Heading, Place, Svg, useCue, useProgress, type At } from "../../kit";
import { AI, BLOG, CARD, GRAY, INK, LINE, ME, Me, PAPER, Sheet, Window, YEL, cl, makeGrow, mix, spring } from "../started-personal-blog/parts";

// ---- 4 ----
const Box: React.FC<{ x: number; at: At; color: string; title: string; children?: React.ReactNode }> = ({ x, at, color, title, children }) => (
  <Appear at={at} kind="pop" style={{ position: "absolute", left: x, top: 260 }}>
    <div style={{ width: 440, height: 380, background: CARD, border: `8px solid ${color}`, borderRadius: 24, boxSizing: "border-box", textAlign: "center", overflow: "hidden" }}>
      <div style={{ background: color, color: "#fff", fontSize: 56, fontWeight: 900, padding: "10px 0 14px" }}>{title}</div>{children}
    </div>
  </Appear>
);
const Stack: React.FC = () => {
  const f = useCurrentFrame();
  const out = useProgress("astro", 10), none = useProgress("none", 40, Easing.inOut(Easing.cubic)), drop = useProgress("easy", 22, Easing.out(Easing.bounce));
  const std = useCue("std"), host = useCue("host"), easy = useCue("easy"), content = useCue("content");
  const tok = (s: number, x0: number, x1: number) => { const u = ((f - s) % 40) / 40; return f > s ? <Sheet x={mix(x0, x1, u)} y={450} s={0.38} color={BLOG} opacity={Math.sin(Math.PI * u)} /> : null; };
  return (
    <>
      <div style={{ opacity: 1 - out }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: mix(1500, 620, none), height: mix(700, 230, none), border: `8px dashed ${AI}`, borderRadius: 24, background: `repeating-linear-gradient(0deg, transparent 0 58px, ${LINE} 58px 60px), repeating-linear-gradient(90deg, transparent 0 58px, ${LINE} 58px 60px)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Heading size={mix(170, 100, none)} style={{ color: AI, background: PAPER, padding: "0 30px" }}>技術構成</Heading>
          </div>
        </div>
      </div>
      <Box x={620} at="astro" color={BLOG} title="Astro">
        <svg viewBox="0 0 440 280" width={424} height={270}>
          <circle cx={220} cy={130} r={56} fill={BLOG} />
          {[0, 1, 2].map((i) => { const a = f / 22 + (i * Math.PI * 2) / 3, p = cl((f - content - i * 6) / 12); return <Sheet key={i} x={220 + Math.cos(a) * 150} y={130 + Math.sin(a) * 78} s={0.34} color={INK} opacity={p} />; })}
        </svg>
      </Box>
      <Appear at="content" style={{ position: "absolute", left: 540, top: 140, width: 600, textAlign: "center" }}><Heading size={72} style={{ color: BLOG }}>content-driven</Heading></Appear>
      <Box x={0} at="md" color={INK} title="Markdown"><Code at="md+6" code={"# 見出し\n- 本文\n- 本文"} cps={14} size={40} style={{ borderRadius: 0, height: 300, background: CARD, color: INK }} /></Box>
      <Svg><Arrow at="std" from={[470, 450]} to={[590, 450]} width={14} /><Arrow at="host" from={[1090, 450]} to={[1210, 450]} width={14} />{f < host ? tok(std + 14, 450, 620) : <>{tok(std + 14, 450, 620)}{tok(host + 14, 1070, 1240)}</>}</Svg>
      <Box x={1240} at="host" color={AI} title="GitHub Pages">
        <svg viewBox="0 0 440 280" width={424} height={270} fill="none" stroke={AI} strokeWidth={10}><circle cx={220} cy={130} r={100} /><ellipse cx={220} cy={130} rx={Math.abs(Math.cos(f / 25)) * 100} ry={100} /><path d="M120,130 H320 M135,80 H305 M135,180 H305" /></svg>
      </Box>
      <Me x={1310} y={mix(-500, 26, drop)} w={300} opacity={f >= easy ? 1 : 0} />
    </>
  );
};
// ---- 5 ----
const Typed: React.FC<{ at: At; text: string; cps?: number }> = ({ at, text, cps = 14 }) => {
  const f = useCurrentFrame(), n = Math.max(0, Math.floor(((f - useCue(at)) / 30) * cps));
  return <>{text.slice(0, n)}{n < text.length && n > 0 && <span style={{ color: BLOG }}>▍</span>}</>;
};
const Skill: React.FC = () => {
  const f = useCurrentFrame();
  const bar = useProgress("setup+50", 60), chore = useProgress("chore", 14), nw = useProgress("new", 12), sk = useProgress("skill", 18, spring), c0 = useCue("chore");
  return (
    <>
      <div style={{ opacity: 1 - nw }}>
        <Place x={560} y={90} w={1120} h={640} style={{ background: INK, color: PAPER, borderRadius: 24, padding: 56, boxSizing: "border-box", fontSize: 52, fontWeight: 700 }}>
          <div style={{ color: "#8FB7D6", fontSize: 60, fontWeight: 900 }}>Claude Code</div>
          <div style={{ marginTop: 40 }}>&gt; <Typed at="setup+6" text="Astro をセットアップして" cps={12} /></div>
          <div style={{ marginTop: 40, height: 56, border: `5px solid ${PAPER}`, borderRadius: 28, overflow: "hidden", opacity: bar > 0 ? 1 : 0.2 }}><div style={{ height: "100%", width: `${bar * 100}%`, background: ME }} /></div>
        </Place>
        <Me x={0} y={280} w={500} />
        <Svg>
          {["ファイル名", "説明文", "レビュー"].map((s, i) => {
            const p = Easing.inOut(Easing.cubic)(cl((f - c0 - 14 - i * 26) / 34));
            return <g key={s} transform={`translate(${mix(260, 800 + i * 300, p)} ${mix(120, 620, p) - Math.sin(Math.PI * p) * 160})`} opacity={chore * (p > 0 ? 1 : 0)}><rect x={-140} y={-50} width={280} height={100} rx={20} fill={YEL} /><text y={17} fontSize={48} fontWeight={900} textAnchor="middle" fill={INK}>{s}</text></g>;
          })}
        </Svg>
      </div>
      <div style={{ opacity: nw }}>
        <Place x={20} y={20} style={{ fontSize: 48, fontWeight: 900, color: ME }}>日本語のタイトル</Place>
        <Place x={0} y={96} w={720} h={130} style={{ background: CARD, border: `6px solid ${ME}`, borderRadius: 20, fontSize: 56, fontWeight: 900, display: "flex", alignItems: "center", paddingLeft: 36, boxSizing: "border-box" }}><Typed at="new+20" text="個人ブログの技術構成" cps={6} /></Place>
        <Svg><Arrow at="slug" from={[360, 250]} to={[360, 400]} color={AI} width={16} /><Arrow at="file" from={[745, 530]} to={[850, 530]} color={AI} width={16} /></Svg>
        <Appear at="slug" style={{ position: "absolute", left: 20, top: 420 }}><div style={{ fontSize: 48, fontWeight: 900, color: AI }}>slug</div></Appear>
        <Appear at="slug+6" style={{ position: "absolute", left: 0, top: 490 }}><div style={{ width: 720, height: 130, background: CARD, border: `6px solid ${AI}`, borderRadius: 20, fontSize: 46, fontWeight: 700, fontFamily: "JetBrainsMono Nerd Font, monospace", display: "flex", alignItems: "center", paddingLeft: 28, boxSizing: "border-box" }}><Typed at="slug+14" text="personal-blog-tech-stack" cps={16} /></div></Appear>
        <Appear at="file" kind="pop" style={{ position: "absolute", left: 880, top: 60 }}>
          <div style={{ width: 800, height: 680, background: INK, color: PAPER, borderRadius: 24, boxSizing: "border-box", padding: "36px 44px", fontSize: 40, lineHeight: 1.55, fontWeight: 500, whiteSpace: "pre-wrap" }}>
            <div style={{ color: "#8FB7D6", fontSize: 38 }}>personal-blog-tech-stack.md</div>
            <div>---</div>
            <div><b style={{ color: YEL }}>title:</b> 個人ブログの技術構成</div>
            <div><b style={{ color: YEL }}>pubDate:</b> 2026-02-10</div>
            <div><b style={{ color: YEL }}>tags:</b> ['tech']</div>
            <div style={{ minHeight: 124 }}><Appear at="desc+20" kind="fade"><b style={{ color: YEL }}>description:</b> <Typed at="desc+26" text="個人ブログを作ったのでその技術構成について" cps={10} /></Appear></div>
            <div>---</div>
          </div>
        </Appear>
        <div style={{ position: "absolute", left: 290, top: 660, transform: `scale(${Math.max(0, sk)})` }}><div style={{ background: AI, color: "#fff", borderRadius: 60, padding: "10px 60px 16px", fontSize: 76, fontWeight: 900 }}>Skill</div></div>
      </div>
    </>
  );
};

// ---- 6 ----
const Fix: React.FC<{ at: string; ng: string; ok: string; y: number }> = ({ at, ng, ok, y }) => {
  const p = useProgress(`${at}`, 12);
  return (
    <Place x={860} y={y} w={820} style={{ fontSize: 54, fontWeight: 900, opacity: p, whiteSpace: "nowrap" }}>
      <span style={{ color: GRAY, textDecoration: "line-through", textDecorationColor: BLOG, textDecorationThickness: 8 }}>{ng}</span><span style={{ color: BLOG }}> → {ok}</span>
    </Place>
  );
};
const Review: React.FC = () => {
  const f = useCurrentFrame();
  const too = useProgress("too", 16, spring), st = useProgress("struct", 16), nm = useProgress("name", 12);
  const row = (i: number, y: number, h: number) => <rect key={i} x={110} y={y} width={540 * (h > 40 ? 0.7 : 1 - (i % 3) * 0.12)} height={h} rx={h / 2} fill={h > 40 ? INK : LINE} />;
  const gx = 380 + Math.sin(f / 18) * 190, gy = 400 + Math.sin(f / 29) * 230;
  return (
    <>
      <Svg>
        <rect x={50} y={10} width={680} height={770} rx={24} fill={CARD} stroke={INK} strokeWidth={8} />
        {[70, 310, 550].map((y, b) => <g key={y}>{row(b, y, 50)}{[0, 1, 2].map((i) => row(i, y + 76 + i * 44, 24))}<rect x={84} y={y - 24} width={612} height={226} rx={16} fill="none" stroke={AI} strokeWidth={10} strokeDasharray="24 14" strokeDashoffset={-f} opacity={st * (1 - nm * 0.7)} /></g>)}
        <g transform={`translate(${gx} ${gy})`} opacity={cl(too)}><circle r={100} fill="#8FB7D6" fillOpacity={0.35} stroke={AI} strokeWidth={18} /><path d="M72,72 L160,160" stroke={AI} strokeWidth={34} strokeLinecap="round" /></g>
      </Svg>
      <div style={{ position: "absolute", left: 860, top: 10, transformOrigin: "left", transform: `scale(${Math.max(0, too)})` }}><div style={{ background: AI, color: "#fff", borderRadius: 60, padding: "8px 54px 14px", fontSize: 72, fontWeight: 900 }}>レビュー Skill</div></div>
      <Me x={960} y={230} w={520} opacity={1 - useProgress("typo", 10)} />
      <Appear at="typo" style={{ position: "absolute", left: 860, top: 190 }}><Heading size={64}>誤字脱字</Heading></Appear>
      <Appear at="struct" style={{ position: "absolute", left: 860, top: 300 }}><Heading size={64}>全体の構成</Heading></Appear>
      <Appear at="name" style={{ position: "absolute", left: 860, top: 410 }}><Heading size={64}>固有名詞の表記</Heading></Appear>
      <Fix at="name+25" ng="Github" ok="GitHub" y={520} />
      <Fix at="name+45" ng="claude code" ok="Claude Code" y={605} />
      <Fix at="name+65" ng="Chat GPT" ok="ChatGPT" y={690} />
    </>
  );
};

// ---- 7 ----
const Icon: React.FC = () => {
  const f = useCurrentFrame();
  const clear = useProgress("pic+38", 24), fav = useProgress("fav", 30, Easing.inOut(Easing.cubic)), win = useProgress("fav", 16);
  const w = mix(560, 88, fav), x = mix(560, 330, fav), y = mix(110, 170, fav);
  return (
    <>
      <div style={{ opacity: win }}>
        <Window x={140} y={150} w={1400} h={560} tab={<div style={{ marginLeft: 20, alignSelf: "flex-end", width: 620, height: 72, background: CARD, borderRadius: "16px 16px 0 0" }} />}>
          <div style={{ padding: 60 }}><Heading size={110} style={{ color: BLOG }}>個人ブログ</Heading>{[900, 760, 980].map((v, i) => <div key={i} style={{ width: v, height: 28, background: LINE, borderRadius: 14, marginTop: 34 }} />)}</div>
        </Window>
      </div>
      <Place x={x} y={y} w={w} h={w} style={{ background: `repeating-conic-gradient(#fff 0 25%, #D5D5D5 0 50%) 0 0/56px 56px`, opacity: clear * (1 - fav), borderRadius: 20 }} />
      <Img src={avatar} style={{ position: "absolute", left: x, top: y, width: w, height: w, imageRendering: "pixelated", borderRadius: 20, opacity: 1 - clear }} />
      <Img src={avatarT} style={{ position: "absolute", left: x, top: y, width: w, height: w, imageRendering: "pixelated" }} />
      <Svg><circle cx={377} cy={214} r={95 + Math.sin(f / 5) * 10} fill="none" stroke={BLOG} strokeWidth={12} opacity={cl((fav - 0.95) * 20)} /></Svg>
    </>
  );
};

export default { scenes: { stack: Stack, skill: Skill, review: Review, icon: Icon, grow: makeGrow("try", 1e9, "grow") } } satisfies VideoDef;
