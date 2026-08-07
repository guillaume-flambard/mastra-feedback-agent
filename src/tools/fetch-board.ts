import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const fetchBoardTool = createTool({
  id: "fetch_feedback_board",
  description:
    "Fetch a Featurebase public feedback board and return its posts with titles, upvotes, status and category.",
  inputSchema: z.object({
    boardUrl: z.string().describe("Public Featurebase board URL (e.g. https://feedback.featurebase.app/)"),
  }),
  execute: async ({ boardUrl }) => {
    const res = await fetch(boardUrl, {
      headers: { "User-Agent": "mastra-feedback-agent/0.1" },
    });
    if (!res.ok) throw new Error(`Board fetch failed: ${res.status}`);
    const html = await res.text();

    // The board is a Next.js SSR page; the first page of posts is embedded in
    // __NEXT_DATA__. Extract it without a DOM dependency.
    const m = html.match(
      /<script id="__NEXT_DATA__" type="application\/json"[^>]*>(.*?)<\/script>/s,
    );
    if (!m) return { posts: [] };
    const data = JSON.parse(m[1]);
    const fallback = data?.props?.pageProps?.fallback ?? {};
    const posts: unknown[] = [];
    for (const key of Object.keys(fallback)) {
      if (!key.includes("submission")) continue;
      const value = fallback[key];
      const results = Array.isArray(value) && value[0]?.results ? value[0].results : [];
      for (const raw of results) {
        const content = String(raw.content ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        const status = raw.postStatus?.label ?? raw.postStatus?.name ?? "";
        const category = raw.postCategory?.name ?? raw.postCategory?.label ?? "";
        posts.push({
          title: raw.title,
          upvotes: raw.upvotes ?? 0,
          status,
          category,
          content: content.slice(0, 500),
          url: `https://feedback.featurebase.app/p/${raw.slug}`,
        });
      }
    }
    return { posts };
  },
});
