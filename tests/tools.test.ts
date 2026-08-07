import { describe, expect, it } from "vitest";
import { fetchBoardTool } from "../src/tools/fetch-board";

describe("fetchBoardTool", () => {
  it("parses real posts from the Featurebase public board", async () => {
    const { posts } = await fetchBoardTool.execute!({
      boardUrl: "https://feedback.featurebase.app/",
      context: { provider: "openai" as any, toolCallId: "test" },
    });
    expect(posts.length).toBeGreaterThan(5);
    expect(posts[0]).toMatchObject({ title: expect.any(String), upvotes: expect.any(Number) });
  });
});
