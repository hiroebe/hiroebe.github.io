// 確認用の静止画を撮るための入り口（scripts/video/stills.ts）。posts/<記事>/ に scenes.tsx と timing.json があれば登録される
import { Composition, registerRoot } from "remotion";
import { Movie, type VideoDef } from "./Movie";
import { FPS, type Timing } from "./types";

type Ctx = { keys(): string[]; (key: string): any };
declare const require: { context(dir: string, deep: boolean, re: RegExp): Ctx };
const defs = require.context("./posts", true, /^\.\/[^/]+\/scenes\.tsx$/);
const timings = require.context("./posts", true, /^\.\/[^/]+\/timing\.json$/);

registerRoot(() => (
  <>
    {defs.keys().map((key) => {
      const id = key.split("/")[1];
      const tKey = `./${id}/timing.json`;
      if (!timings.keys().includes(tKey)) return null;
      const timing: Timing = timings(tKey);
      const def: VideoDef = defs(key).default;
      // 字幕は、ナレーションとのズレを見るために出す
      return <Composition key={id} id={id} component={() => <Movie def={def} timing={timing} captions />} fps={FPS} width={1920} height={1080} durationInFrames={timing.duration} />;
    })}
  </>
));
