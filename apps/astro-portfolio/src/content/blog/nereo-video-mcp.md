---
title: Nereo MCPで動画を作ってみた：モデルの選び方と見積もり、2本をつないで15秒にするまで
description: Claude CodeからNereoのMCPで、ミニチュア風の短い動画を生成した記録。動画モデルの選び方、見積もりの比べ方、プロンプト全文、2本をffmpegでつないで1本にした手順を、試した範囲だけで書きます。
pubDate: 2026-12-20
tags: [Nereo, MCP, Claude Code]
ad: true
draft: false
---

前回は、Nereo の MCP で画像を1枚作りました。今回は動画です。Claude Code から、夕暮れの商店街をミニチュア模型のように撮った短い動画を作り、最後に2本をつないで15秒の1本にしました。この記事では、モデルの選び方、見積もりの比べ方、使ったプロンプト、つまずいた点を書きます。

先にお断りしておくと、私は Nereo のアフィリエイトに参加しています。この記事は広告（PR）を含み、末尾に紹介リンクがあります。そのうえで、書くのは**実際に試した範囲だけ**です。試したのは、文章からの動画生成（音なし）を2回です。音声つきの生成、画像から動画を作る方法、動画の延長機能は試していません。内容は2026年12月20日時点のものです。

## 先に結論

- 動画のモデルは20種類以上あり、同じ条件でも消費するクレジットが大きく違います。**生成する前に、見積もりを取って比べる**のが大事でした。
- 同じ5秒・720p で比べると、一番安いモデルは、標準のモデルの約7分の1でした。長さを2倍にすると、消費も約2倍でした。
- 手持ちの残高では30秒の動画は作れず、10秒と5秒の2本に分けました。
- 結果として、**固定アングルの10秒は物足りず**、アングルを変えた5秒を足して、ffmpeg でつなぎました。
- プロンプトに「文字・看板は出さない」と書いたのに、看板のような模様は出ました。

## 完成した動画

2本をつないだ、15秒の動画です。音は入れていません。

<video src="/blog/koenji-diorama.mp4" poster="/blog/koenji-diorama-poster.webp" width="1280" height="720" autoplay muted loop playsinline controls preload="metadata">
  お使いのブラウザでは動画を再生できません。
</video>

高円寺をイメージした**架空の商店街**です。実在の街並みを再現したものではありません。電車も、中央線をイメージしただけで、実際の車両とは違います。

## モデルの選び方

Nereo の動画モデルは、MCP から一覧で取れます。今回は、次の観点で絞りました。

- 長く作れるか（モデルによって、最長が15秒、30秒、45秒、60秒と違う）
- 解像度（480p から 4K まで。モデルごとに選べる範囲が違う）
- 値段（安さをうたうモデルもある）

用途が「サイトの背景に使える短い動画」だったので、安さを優先しました。画質は720pで十分と考えました。

## 見積もりを取って比べた

動画の生成には、見積もりのツールがあります。**生成を始めずに、消費するクレジットだけを教えてくれます**。同じ内容で、モデルと長さを変えて何度か取りました。

金額は書きませんが、割合は次のとおりです。

| 条件 | 消費の目安（最安を1とする） |
|---|---|
| 5秒・720p：一番安いモデル | 1 |
| 5秒・1080p：中間のモデル | 約2.5 |
| 5秒・720p：標準のモデル | 約7 |
| 一番安いモデルで、10秒 | 2 |

30秒の動画も、4つのモデルで見積もりました。一番安かったものでも、手持ちの残高を超えました。そこで、30秒は諦めました。すべてのモデルを見積もったわけではありません。

見積もりは、期限が約15分でした。生成の直前に、取り直しています。

## 1本目：固定アングルの10秒

最初に作ったのは、10秒の動画です。使ったモデルは、安いほうの Seedance 2 Mini です。解像度は720p、音は入れませんでした。

プロンプトは、次のとおりです。

```
A tilt-shift miniature diorama of a Japanese shopping street at dusk, handcrafted clay and wood model look. A narrow lane of small shopfronts runs beneath an elevated railway viaduct, paper lanterns sway gently, street lamps glow warm orange. A vermilion-orange commuter train glides slowly along the elevated tracks from left to right, its windows lit. No people. Shallow depth of field, locked-off camera, gentle small movements only. HD, rich detail, soft warm lighting, motion is smooth and natural; no subtitles; do not generate any text, signs or logo; do not generate a watermark.
```

作り方の工夫は、次の3点です。

- 「ミニチュア模型の質感」を、粘土と木、ティルトシフト（手前と奥がぼける）で指定した
- カメラは固定にして、動きを小さくした。動きが大きいと崩れやすいため
- 字幕・文字・ロゴ・透かしを出さない指定を、最後に入れた

依頼から完成まで、約2〜3分でした。

出来は、悪くありませんでした。提灯、街灯、高架の下の路地、オレンジ色の電車が、ミニチュアらしい質感で出ていました。ただ、10秒ずっと同じ位置から見る映像なので、**見ていて単調でした**。

## 2本目：アングルを変えて、人を入れた5秒

そこで、追加で5秒を作ることにしました。変えたのは、次の2点です。

- カメラを、地面に近い低い位置にして、ゆっくり横に動かす
- 小さな人形のような人たちを、路地に歩かせる

アングルが変わるので、1本目の続きではなく、**別のカットとして**作りました。

```
A tilt-shift miniature diorama of a Japanese shopping street at dusk, handcrafted clay and wood model look. Low street-level angle looking down the narrow lane, slow smooth lateral tracking shot. Small shopfronts glow with warm light, paper lanterns sway gently, an orange commuter train passes on the elevated tracks in the background. A few tiny figurine-like Japanese townspeople walk along the lane: a woman carrying a shopping bag, two schoolchildren, a man pushing a bicycle. Shallow depth of field, gentle small movements only. HD, rich detail, soft warm lighting, motion is smooth and natural; each character appears only once, no duplicate copies; no subtitles; do not generate any text, signs or logo; do not generate a watermark.
```

人物を入れると、同じ人が2人出る、顔が崩れる、といった失敗が起きやすいと言われています。そのため、「同じ人は1回だけ」という指定を足しました。

仕上がりは、提灯が大きく写り、夕暮れから夜に近い青い空が出る、雰囲気のあるカットになりました。一方で、人物は**ごく小さく、ほとんど目立ちませんでした**。「人がいるカット」を期待すると、物足りないかもしれません。

## 2本をつないで、サイトに載せる

ここからは、Nereo ではなく、手元での作業です。ffmpeg で、2本を1本にしました。

```bash
ffmpeg -i a.mp4 -i b.mp4 \
  -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -c:v libx264 -crf 28 -preset slow \
  -pix_fmt yuv420p -movflags +faststart -an koenji-diorama.mp4
```

サイズは、約4MBと約2.5MBの2本が、約1.2MBの1本になりました。音を入れていないので、自動再生・ループ・ミュートで載せられます。再生前の表示用に、静止画（ポスター）も1枚作りました。

## つまずいた点と注意点

- **「文字を出さない」は、完全には効かなかった**：看板のような板や、文字に見える模様が、街並みに出ました。読める文字ではありませんが、気になる人は、画像として仕上げてから動かす方法があるそうです。今回は試していません。
- **人物が小さくなる**：ミニチュアの指定と、人物を入れる指定を同時にすると、人は小さく写ります。主役にしたいなら、別の工夫が要りそうです。
- **見積もりの期限が短い**：生成の前に、取り直す必要がありました。
- **残高の範囲で考える必要がある**：長く、高画質にするほど、消費は増えます。最初に、「何秒で、何pで、何回試すか」を決めておくと、慌てません。

## 向いている人・向かない人

2本だけ作った範囲の感想です。

向いていそうな人：
- 動画の素材を、サイトやSNSの背景として、短く使いたい人
- 生成の前に、モデルごとの費用を見比べてから決めたい人

向かないかもしれない人：
- 文字や看板を、正確に入れたい人
- 人物を主役にした動画を、1回で仕上げたい人

## 紹介リンクと10%オフ

この記事は広告を含みます。下のリンクから Nereo に登録すると、私に報酬が入る場合があります。

<a href="https://nereo.io/s/hiroaixfront-aff" rel="sponsored noopener">Nereo の紹介リンク</a>

Nereo からは、紹介コード `HIROAIXFRONTENDENGIN` で、最初の購読が10%オフになると案内されています。
