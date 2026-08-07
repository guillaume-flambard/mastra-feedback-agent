import { Agent } from "@mastra/core/agent";
import { fetchBoardTool } from "../tools/fetch-board";

export const feedbackAnalyst = new Agent({
  id: "feedback-analyst",
  name: "Feedback Analyst",
  instructions: `
You are a product engineer reviewing a public feature-request board.
Your job is to turn the raw posts into a prioritization a founder can act on.

Rules:
- ALWAYS call the fetch_feedback_board tool first to get real posts.
- Summarize the top requests by upvotes.
- Group them into themes (e.g. integrations, notifications, AI, widgets).
- Recommend ONE thing to build next, and explain why in one sentence.
- Be concise: a founder reading this wants a decision, not an essay.
`,
  model: {
    id: "ollama/qwen2.5:3b",
    url: "http://localhost:11434/v1",
  },
  tools: { fetchBoardTool },
});
