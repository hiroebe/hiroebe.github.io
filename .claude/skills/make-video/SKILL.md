---
name: make-video
description: Make or update the narrated motion-graphics video embedded in a blog post. Use for "動画にして", "この記事の動画", "動画のここを直して".
argument-hint: "[post-slug]"
---

# 記事 → 動画

記事 `src/content/blog/<記事>.md` から `src/video/posts/<記事>/` を作る。`src/video/posts/cockroachdb-prevent-full-scan/` が完成例。サッカーの部品は `src/video/football.tsx`。コマンドは `pnpm`（なければ `npx -y pnpm@10`）。

## 手順

1. **構成** `plan.json`（型は `src/video/types.ts`）:
   - 話の区切りでシーンに分ける。1シーン10〜25秒、伝えることは1つ。
   - 記事の言い回しと順序は保ち、行に割るだけ。事実を足さない。再生中に本文から同じ文を探して強調するので、`text` は記事どおりにする。言い換えたい箇所があればユーザーに提案する。記事は書き換えない。
   - 1行 = 1字幕。40字以内が目安。図が動くべき瞬間で行を割り、`cue` を付ける。文の途中で割った行は `pause: 0.1`。
   - `speaker`: 13=青山龍星 3=ずんだもん 2=四国めたん 8=春日部つむぎ。指定がなければ8（かわいい声がユーザーの好み）。
2. **音声**: `pnpm video:voice <記事>`。出力のカナを全行読み、誤読は `say` に読み仮名で書いて再実行する。
3. **図** `scenes.tsx`: シーンidごとのコンポーネントを default export。部品は `src/video/kit.tsx`。
4. **目視確認**: `pnpm video:check` のあと `pnpm video:stills <記事> [シーンid]`。出た一覧画像(sheet-*.jpg)を**全部 Read で見て**（怪しいコマだけ個別の jpeg を見る。直した後は該当シーンだけ撮り直す）、はみ出し・重なり・読みにくさ・ナレーションとのズレを直す。
5. **仕上げ**: `pnpm build` が通ることを確かめる。

修正依頼では必要な段階からやり直す（文言なら1から、見た目だけなら3から）。

記事が更新されたときは、記事と `plan.json` を比べ、変わった行とそのシーンだけ直す（変わっていない行の音声は使い回される）。

## 図の作り方

- **字幕をそのまま画面に書かない**。仕組み・量・関係・変化を絵で見せる。箇条書きが並ぶ画面は最後の手段。
- 話に合わせて動かす。タイミングは cue で取る（`at="five"`, `at="five+10"`）。フレーム数の直書きはシーン冒頭だけ。
- 5秒以上なにも動かない画面を作らない。
- 1画面の主役は1つ。文字は本文40px以上、見出し72px以上。
- 同じ概念には動画を通して同じ色を使う。
- 図の領域は 1680x800（左上原点）。下は字幕が重なるので置かない。全面背景は `left:-120, top:-80, 1920x1080`。
- アニメーションは必ず `useCurrentFrame` / `useProgress` から計算する。CSS transition / animation、`Math.random()`、`Date` は壊れる。
- 写真やロゴは同じディレクトリに置いて `import photo from "./photo.png?url"` → `<Img src={photo}>`。権利の不明なものは使わない。
- 複数の動画で使えそうな部品ができたら kit.tsx に移す。
- `src/video/` 直下の部品を変えると全記事の動画に影響する。

クレジット「VOICEVOX:キャラ名」はプレイヤーと最終シーンに自動で入る。消さない。
