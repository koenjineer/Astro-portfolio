import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // true のとき、記事の冒頭に広告（PR）表記を出す。アフィリエイトリンクを含む記事は必ず true にする
    tags: z.array(z.string()).default([]),
    ad: z.boolean().default(false),
    // 下書きは本番ビルドから除外する（ローカルの開発サーバーでは見える）
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
