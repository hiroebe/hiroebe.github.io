// 各行の終わりの画面を .cache/stills/<記事>/ に書き出す（見た目の確認用）。第2引数でシーンを絞れる
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { ensureBrowser, openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { article, cache, root } from "./lib.ts";
import type { Timing } from "../../src/video/types.ts";

const { id, dir } = article(), only = process.argv[3];
const timing: Timing = JSON.parse(fs.readFileSync(path.join(dir, "timing.json"), "utf8"));
const out = path.join(cache, "stills", id);
if (!only) fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// Remotion の一時ファイルが /tmp に残るので、専用の場所に作らせて最後に消す
const tmp = fs.mkdtempSync(path.join(cache, "tmp-"));
process.env.TMPDIR = tmp;
process.on("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));

await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.join(root, "src/video/remotion.tsx") });
const composition = await selectComposition({ serveUrl, id });
const browser = await openBrowser("chrome");
const files: string[] = [];
for (const [si, s] of timing.scenes.entries()) {
  if (only && s.id !== only) continue;
  for (const [li, l] of s.lines.entries()) {
    const output = path.join(out, `${String(si + 1).padStart(2, "0")}-${s.id}-${li + 1}.jpeg`);
    await renderStill({ serveUrl, composition, output, frame: s.from + l.from + l.duration - 2, imageFormat: "jpeg", scale: 0.5, puppeteerInstance: browser });
    files.push(output);
  }
}
await browser.close({ silent: true });
// 9枚ずつ一覧にまとめる（1枚ずつ見るよりトークンが少なく済む）
for (const f of fs.readdirSync(out)) if (f.startsWith("sheet-")) fs.rmSync(path.join(out, f));
for (let i = 0; i < files.length; i += 9) {
  const part = files.slice(i, i + 9), sheet = path.join(out, `sheet-${i / 9 + 1}.jpg`);
  const list = path.join(out, "list.txt");
  fs.writeFileSync(list, part.map((f) => `file '${f}'`).join("\n"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-vf", `scale=640:-1,tile=3x${Math.ceil(part.length / 3)}`, "-frames:v", "1", sheet]);
  fs.rmSync(list);
  console.log(sheet, part.map((f) => path.basename(f, ".jpeg")).join(" "));
}
process.exit(0);
