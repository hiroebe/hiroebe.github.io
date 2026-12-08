import fs from "node:fs";
import path from "node:path";

export const root = path.resolve(import.meta.dirname, "../..");
export const cache = path.join(root, ".cache");

/** 第1引数の記事と、その動画のディレクトリ */
export const article = () => {
  const id = process.argv[2];
  if (!id || !/^[a-z0-9-]+$/.test(id) || !["md", "mdx"].some((e) => fs.existsSync(path.join(root, "src/content/blog", `${id}.${e}`)))) {
    console.error("使い方: pnpm video:<コマンド> <記事>（src/content/blog/<記事>.md があること）");
    process.exit(1);
  }
  return { id, dir: path.join(root, "src/video/posts", id) };
};
