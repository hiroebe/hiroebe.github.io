// plan.json → audio.m4a と timing.json。変わっていない行の音声は使い回す
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { article, cache } from "./lib.ts";
import { FPS, type Plan, type Timing } from "../../src/video/types.ts";

const API = process.env.VOICEVOX_URL ?? "http://127.0.0.1:50021";
const NAME = "blog-voicevox";
const LEAD = 0.5, GAP = 0.25, TAIL = 0.7, END = 2.5; // 秒

const { dir } = article();
const plan: Plan = JSON.parse(fs.readFileSync(path.join(dir, "plan.json"), "utf8"));
const speed = plan.speed ?? 1.1;
const voiceDir = path.join(cache, "voice");
fs.mkdirSync(voiceDir, { recursive: true });

const alive = () => fetch(`${API}/version`).then((r) => r.ok, () => false);
const call = async (p: string, init?: RequestInit) => {
  const r = await fetch(API + p, init);
  if (!r.ok) throw new Error(`VOICEVOX ${p}: ${r.status} ${await r.text()}`);
  return r;
};
let started = false;
const start = async () => {
  if (await alive()) return;
  console.log("VOICEVOX を起動中…");
  execFileSync("docker", ["run", "--rm", "-d", "--name", NAME, "-p", "127.0.0.1:50021:50021", "voicevox/voicevox_engine:cpu-latest"], { stdio: ["ignore", "ignore", "inherit"] });
  started = true;
  for (let i = 0; i < 90; i++) {
    if (await alive()) return;
    await sleep(1000);
  }
  throw new Error("VOICEVOX が起動しません");
};
const wavSeconds = (b: Buffer) => {
  for (let o = 12, rate = 0; o < b.length; ) {
    const id = b.toString("latin1", o, o + 4), size = b.readUInt32LE(o + 4);
    if (id === "fmt ") rate = b.readUInt32LE(o + 16);
    if (id === "data") return size / rate;
    o += 8 + size + (size % 2);
  }
  throw new Error("wav が読めません");
};

try {
  await start();
  const speakers: any[] = await (await call("/speakers")).json();
  const who = speakers.find((s) => s.styles.some((x: any) => x.id === plan.speaker));
  if (!who) throw new Error(`speaker ${plan.speaker} がありません`);

  const wavs: { file: string; at: number }[] = [];
  let total = 0;
  const scenes: Timing["scenes"] = [];
  for (const [si, s] of plan.scenes.entries()) {
    console.log(`\n[${s.id}]`);
    let t = LEAD;
    const lines: Timing["scenes"][number]["lines"] = [];
    for (const l of s.lines) {
      const say = l.say ?? l.text;
      const hash = createHash("sha1").update(JSON.stringify([say, plan.speaker, speed])).digest("hex").slice(0, 12);
      const wav = path.join(voiceDir, `${hash}.wav`);
      const query: any = await (await call(`/audio_query?speaker=${plan.speaker}&text=${encodeURIComponent(say)}`, { method: "POST" })).json();
      console.log(`  ${l.text}\n    → ${query.kana.replace(/['_/]/g, "")}${l.text.length > 60 ? "  ★字幕が長い" : ""}`);
      if (!fs.existsSync(wav)) {
        Object.assign(query, { speedScale: speed, prePhonemeLength: 0.05, postPhonemeLength: 0.05 });
        const r = await call(`/synthesis?speaker=${plan.speaker}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(query) });
        fs.writeFileSync(wav, Buffer.from(await r.arrayBuffer()));
      }
      const d = wavSeconds(fs.readFileSync(wav));
      lines.push({ text: l.text, cue: l.cue, from: Math.round(t * FPS), duration: Math.ceil(d * FPS) });
      wavs.push({ file: wav, at: total + Math.round(t * FPS) });
      t += d + (l.pause ?? GAP);
    }
    const duration = Math.ceil((t + (si === plan.scenes.length - 1 ? END : TAIL)) * FPS);
    scenes.push({ id: s.id, from: total, duration, lines });
    total += duration;
  }
  const timing: Timing = { title: plan.title, credit: `VOICEVOX:${who.name}`, duration: total, scenes };
  fs.writeFileSync(path.join(dir, "timing.json"), JSON.stringify(timing, null, 2) + "\n");

  // 1本にまとめ、音量を揃える
  const filters = wavs.map((w, i) => `[${i}]adelay=${Math.round((w.at / FPS) * 1000)}:all=1[a${i}]`);
  filters.push(`${wavs.map((_, i) => `[a${i}]`).join("")}amix=inputs=${wavs.length}:normalize=0:duration=longest,apad,atrim=0:${total / FPS},loudnorm=I=-15:TP=-1.5:LRA=11[out]`);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...wavs.flatMap((w) => ["-i", w.file]), "-filter_complex", filters.join(";"), "-map", "[out]", "-ar", "48000", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", path.join(dir, "audio.m4a")], { stdio: "inherit" });
  console.log(`\n${(total / FPS).toFixed(1)}秒 / ${timing.credit}`);
} finally {
  // メモリを空けるため、自分で起動したものは止める
  if (started) execFileSync("docker", ["stop", "-t", "2", NAME], { stdio: "ignore" });
}
