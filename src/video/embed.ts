// 記事の表紙（ArticleVideo.astro）が押されたら、プレイヤーと音声を読み込む
import type { VideoDef } from "./Movie";
import type { Timing } from "./types";

const scenes = import.meta.glob<VideoDef>("./posts/*/scenes.tsx", { import: "default" });
const timings = import.meta.glob<Timing>("./posts/*/timing.json", { import: "default" });
const audios = import.meta.glob<string>("./posts/*/audio.m4a", { import: "default", query: "?url", eager: true });

// 読み込みを待つ間に「押した直後」でなくなり、音を出せないブラウザがある（iPhone など）
const canPlay = async (url: string) => {
  const a = new Audio(url);
  try {
    await a.play();
    return true;
  } catch {
    return false;
  } finally {
    a.pause();
  }
};

// シークのたびに待たせないよう、音声は先に全部読み込む
const loadAudio = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`音声を読み込めません: ${res.status}`);
  return URL.createObjectURL(await res.blob());
};

for (const host of document.querySelectorAll<HTMLElement>("[data-article-video]")) {
  const dir = `./posts/${host.dataset.articleVideo}`;
  const el = host.shadowRoot!.querySelector<HTMLElement>("#app")!;
  const cover = el.querySelector("button")!;
  const label = el.querySelector(".start")!;
  cover.onclick = async () => {
    cover.disabled = true;
    label.textContent = "読み込み中…";
    try {
      const [{ mount }, def, timing, audio] = await Promise.all([
        import("./player"), scenes[`${dir}/scenes.tsx`](), timings[`${dir}/timing.json`](), loadAudio(audios[`${dir}/audio.m4a`]),
      ]);
      const autoPlay = await canPlay(audio);
      mount(def, timing, { audio, autoPlay, el, host, anchor: host.previousElementSibling!, article: host.closest("article")! });
    } catch (e) {
      console.error(e);
      cover.disabled = false;
      label.textContent = "読み込めませんでした。もう一度押してください";
    }
  };
}
