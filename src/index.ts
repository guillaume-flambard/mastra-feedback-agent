import { feedbackAnalyst } from "./agents/feedback-analyst";

const BOARD = process.env.BOARD_URL ?? "https://feedback.featurebase.app/";

const response = await feedbackAnalyst.generate(
  `Analyze this feature request board and tell me what to build next: ${BOARD}`,
);

console.log("=== Feedback Analyst output ===");
console.log(response.text);
