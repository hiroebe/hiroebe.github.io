import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame } from "remotion";
import { SceneContext, ThemeContext, defaultTheme, type Theme } from "./kit";
import type { Timing } from "./types";

export type VideoDef = { theme?: Partial<Theme>; scenes: Record<string, React.FC> };
type SceneT = Timing["scenes"][number];

const SceneView: React.FC<{ scene: SceneT; first: boolean; last: boolean; credit: string; captions?: boolean; C?: React.FC }> = ({ scene, first, last, credit, captions, C }) => {
  const f = useCurrentFrame();
  const t = React.useContext(ThemeContext);
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const inO = first ? 1 : interpolate(f, [0, 8], [0, 1], clamp);
  const outO = interpolate(f, [scene.duration - 8, scene.duration - 1], [1, last ? 1 : 0], clamp);
  const line = scene.lines.find((l) => f >= l.from && f < l.from + l.duration + 4);
  return (
    <SceneContext.Provider value={scene}>
      <AbsoluteFill style={{ opacity: Math.min(inO, outO) }}>
        {/* 図の領域: 1680x800。下は字幕の帯 */}
        <div style={{ position: "absolute", left: 120, top: 80, width: 1680, height: 800 }}>
          {C ? <C /> : <div style={{ color: "red", fontSize: 60 }}>scenes.tsx に「{scene.id}」がありません</div>}
        </div>
      </AbsoluteFill>
      {captions && line && (
        <div style={{ position: "absolute", left: 160, right: 160, bottom: 44, height: 124, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: t.ink, color: t.paper, fontSize: 42, fontWeight: 500, lineHeight: 1.35, padding: "10px 32px", borderRadius: 10, textAlign: "center", textWrap: "balance", wordBreak: "auto-phrase" } as React.CSSProperties}>
            {line.text}
          </div>
        </div>
      )}
      {last && <div style={{ position: "absolute", right: 36, top: 28, fontSize: 24, color: t.ink, background: t.paper, padding: "4px 14px", borderRadius: 6 }}>{credit}</div>}
    </SceneContext.Provider>
  );
};

export const Movie: React.FC<{ def: VideoDef; timing: Timing; captions?: boolean; audio?: string }> = ({ def, timing, captions, audio }) => {
  const theme = { ...defaultTheme, ...def.theme };
  return (
    <ThemeContext.Provider value={theme}>
      <AbsoluteFill style={{ background: theme.paper, color: theme.ink, fontFamily: theme.font }}>
        {audio && <Audio src={audio} />}
        {timing.scenes.map((s, i) => (
          <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.duration}>
            <SceneView scene={s} first={i === 0} last={i === timing.scenes.length - 1} credit={timing.credit} captions={captions} C={def.scenes[s.id]} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </ThemeContext.Provider>
  );
};
