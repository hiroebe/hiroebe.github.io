import type { Timing } from "./types";
import { FPS } from "./types";

/** 再生前の表示 */
export const playLabel = (timing: Timing) => {
  const s = Math.floor(timing.duration / FPS);
  return `▶ 動画で読む（${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}）`;
};
