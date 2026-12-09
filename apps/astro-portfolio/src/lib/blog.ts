// 日本語の黙読は1分あたり約500字が目安
const CHARS_PER_MINUTE = 500;

const blogDateFormatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "Asia/Tokyo",
});

export function formatBlogDate(date: Date): string {
  return blogDateFormatter.format(date);
}

// Markdownの記号や空白も数えるので、あくまで目安。最短は1分にそろえる
export function getReadingMinutes(body: string | undefined): number {
  const charCount = (body ?? "").replace(/\s/g, "").length;
  return Math.max(1, Math.ceil(charCount / CHARS_PER_MINUTE));
}
