/** posts/<記事>/plan.json: 記事を構成に分けたもの */
export type Plan = {
  title: string;
  speaker: number; // VOICEVOX のスタイルID
  speed?: number;
  scenes: { id: string; lines: PlanLine[] }[];
};
export type PlanLine = {
  text: string; // 字幕
  say?: string; // 読み上げ用（読み間違いを直すとき）
  cue?: string; // この行の開始に合わせて図を動かすための名前
  pause?: number; // 行の後の間（秒）
};

/** posts/<記事>/timing.json: voice が生成。from はシーン先頭からのフレーム数 */
export type Timing = {
  title: string;
  credit: string;
  duration: number;
  scenes: {
    id: string;
    from: number;
    duration: number;
    lines: { text: string; cue?: string; from: number; duration: number }[];
  }[];
};
export const FPS = 30;
