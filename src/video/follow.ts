// 記事の本文から、読み上げている行の場所を探す

type Pos = { node: Text; start: number; end: number };

/** 比較用に、文字と数字だけにする */
const normalize = (s: string) => s.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** 行ごとの本文中の範囲。見つからない行は null（言い換えた行など） */
export const findLines = (article: Element, lines: string[]): (Range | null)[] => {
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, (n) =>
    n.parentElement!.closest("pre, script, style, noscript") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
  let text = "";
  const at: Pos[] = []; // text の各文字が本文のどこにあるか
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    let start = 0;
    for (const c of node.data) {
      const n = normalize(c);
      for (let i = 0; i < n.length; i++) at.push({ node, start, end: start + c.length });
      text += n;
      start += c.length;
    }
  }
  let from = 0;
  return lines.map((line) => {
    const key = normalize(line);
    const i = key ? text.indexOf(key, from) : -1;
    // 短い語の遠い一致は別の場所とみなす（1つの間違いで後ろが全部ずれるのを防ぐ）
    if (i < 0 || (i - from > 600 && key.length < 10)) return null;
    from = i + key.length;
    const range = document.createRange();
    range.setStart(at[i].node, at[i].start);
    range.setEnd(at[from - 1].node, at[from - 1].end);
    return range;
  });
};

/** 画面上の座標にある行 */
export const lineAt = (ranges: (Range | null)[], x: number, y: number) =>
  ranges.findIndex((r) => r && [...r.getClientRects()].some((b) => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom));
