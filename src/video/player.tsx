// 記事に埋め込むプレイヤー。再生に合わせて本文が光り、スクロールする。ArticleVideo.astro が、再生を押されてから読み込む
import React from "react";
import { createRoot } from "react-dom/client";
import { Player, type PlayerRef } from "@remotion/player";
import { playLabel } from "./cover";
import { Movie, type VideoDef } from "./Movie";
import { findLines, lineAt } from "./follow";
import { FPS, type Timing } from "./types";

const App: React.FC<{ def: VideoDef; timing: Timing } & Omit<StartOptions, "el">> = ({ def, timing, audio, autoPlay, host, anchor, article }) => {
  const ref = React.useRef<PlayerRef>(null);
  const [started, setStarted] = React.useState(false);
  const [captions, setCaptions] = React.useState(false);
  const [follow, setFollow] = React.useState(true);
  const [current, setCurrent] = React.useState(-1);
  const lines = React.useMemo(() => timing.scenes.flatMap((s) => s.lines.map((l) => ({ text: l.text, from: s.from + l.from }))), [timing]);
  const ranges = React.useMemo(() => findLines(article, lines.map((l) => l.text)), [article, lines]);

  React.useEffect(() => {
    const p = ref.current!;
    const onFrame = (e: { detail: { frame: number } }) => setCurrent(lines.findLastIndex((l) => l.from <= e.detail.frame));
    const onPlay = () => setStarted(true);
    p.addEventListener("frameupdate", onFrame);
    p.addEventListener("play", onPlay);
    return () => {
      p.removeEventListener("frameupdate", onFrame);
      p.removeEventListener("play", onPlay);
    };
  }, [lines]);

  React.useEffect(() => {
    if (autoPlay) ref.current!.play();
  }, [autoPlay]);

  // 再生を始めたら上に固定する。下の本文が透けないように、ページの背景色を敷く
  React.useEffect(() => {
    host.style.position = started ? "sticky" : "relative";
    let el: Element | null = host.parentElement;
    while (el && getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)") el = el.parentElement;
    host.style.background = !started ? "" : el ? getComputedStyle(el).backgroundColor : "Canvas";
  }, [host, started]);

  // いまの行を光らせる。本文にない行では直前の行のまま
  const range = started ? ranges.slice(0, current + 1).findLast((r) => r) : undefined;
  React.useEffect(() => {
    if (range) CSS.highlights?.set("video-line", new Highlight(range));
    else CSS.highlights?.delete("video-line");
  }, [range]);

  // 再生を始めたらまず動画が上に張り付く位置まで動き、そのあとは本文だけがスクロールする
  React.useEffect(() => {
    if (!started || !follow || (range && !ref.current!.isPlaying())) return;
    const offset = parseFloat(getComputedStyle(host).top) || 0;
    const stick = scrollY + anchor.getBoundingClientRect().top - offset;
    const bottom = offset + host.offsetHeight;
    const line = range ? scrollY + range.getBoundingClientRect().top - bottom - (innerHeight - bottom) * 0.3 : 0;
    // 前のスクロールの途中でも正しい場所に着くように、絶対位置で指定する
    scrollTo({ top: Math.max(stick, line), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [started, range, follow, host, anchor]);

  // 読者が自分でスクロールしたら追うのをやめる
  React.useEffect(() => {
    const stop = () => setFollow(false);
    const onKey = (e: KeyboardEvent) => ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key) && stop();
    addEventListener("wheel", stop, { passive: true });
    addEventListener("touchmove", stop, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("wheel", stop);
      removeEventListener("touchmove", stop);
      removeEventListener("keydown", onKey);
    };
  }, []);

  // 再生を始めたあとは、本文を押すとそこから再生
  React.useEffect(() => {
    if (!started) return;
    const onClick = (ev: Event) => {
      const e = ev as MouseEvent;
      if (e.composedPath().includes(host) || (e.target as Element).closest("a, button, input, summary") || getSelection()?.toString()) return;
      const i = lineAt(ranges, e.clientX, e.clientY);
      if (i < 0) return;
      setFollow(true);
      setCurrent(i);
      ref.current!.seekTo(lines[i].from);
      ref.current!.play();
    };
    article.addEventListener("click", onClick);
    return () => article.removeEventListener("click", onClick);
  }, [started, article, host, lines, ranges]);

  const play = (e: React.MouseEvent) => {
    setFollow(true);
    ref.current!.play(e);
  };
  const close = () => {
    ref.current!.pause();
    setStarted(false);
  };
  const inputProps = React.useMemo(() => ({ def, timing, captions, audio }), [def, timing, captions, audio]);
  return (
    <div className="root">
      <div className="player">
        <Player ref={ref} component={Movie} inputProps={inputProps} durationInFrames={timing.duration} fps={FPS} compositionWidth={1920} compositionHeight={1080} style={{ width: "100%" }} controls />
        {!started && (
          <button className="cover" onClick={play}>
            <span className="title">{timing.title}</span>
            <span className="start">{autoPlay ? playLabel(timing) : "▶ 準備ができました。押して再生"}</span>
          </button>
        )}
      </div>
      <div className="bar">
        <span>{timing.credit}</span>
        {started && (
          <>
            <button aria-pressed={follow} onClick={() => setFollow(!follow)}>追従</button>
            <button aria-pressed={captions} onClick={() => setCaptions(!captions)}>字幕</button>
            <button onClick={close}>閉じる</button>
          </>
        )}
      </div>
    </div>
  );
};

export type StartOptions = { audio: string; autoPlay: boolean; el: HTMLElement; host: HTMLElement; anchor: Element; article: Element };

export const mount = (def: VideoDef, timing: Timing, { el, ...o }: StartOptions) => {
  const mark = document.createElement("style");
  mark.textContent = "::highlight(video-line){background-color:#f2d998;color:#20242e}";
  const fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+JP:wght@400;500;700;900&display=swap";
  document.head.append(mark, fonts);
  createRoot(el).render(<App def={def} timing={timing} {...o} />);
};
