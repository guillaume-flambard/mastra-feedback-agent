# mastra-feedback-agent

**A Mastra agent that reads a product feedback board and tells a founder what to build next. Runs fully on a local LLM — no API key, no cloud model.**

Built as a proof-of-work application: it uses the [Mastra](https://mastra.ai) agent framework end to end, against the real public feedback board at feedback.featurebase.app, and produces a ranked, justified recommendation.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Mastra](https://img.shields.io/badge/Mastra-1.57-000000)](https://mastra.ai)
[![Tests](https://img.shields.io/badge/1%20test-green)](#tests)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## Why this exists

A feature-request board is noise until a product engineer turns it into a decision. The usual answer is a wall of posts sorted by votes, which hides the themes behind individual asks. This agent does the analysis step instead: it fetches real posts with a tool, then reasons over them with an LLM and recommends one thing to build next — with a justification the founder can check.

Two things make it a proof of work rather than a toy:

1. **The tool call is real.** The agent has a `fetchBoardTool` that hits the actual public board and extracts posts (titles, upvotes, status, category) from the Next.js SSR payload.
2. **The model runs locally.** No OpenAI/Anthropic key — the agent drives Ollama (`qwen2.5:3b` via its OpenAI-compatible endpoint). You can run it end to end on a laptop.

## Quickstart

Requirements: [Ollama](https://ollama.com) running locally with a model pulled:

```bash
ollama pull qwen2.5:3b
npm install
npm start
```

The agent fetches the Featurebase public board, analyzes it, and prints a recommendation. Point it anywhere:

```bash
BOARD_URL=https://your-org.featurebase.app npm start
```

## Sample output

The agent called `fetchBoardTool`, got the real board, and produced:

> The top request by upvotes is the **Heap integration** with 21 votes. Since this involves connecting two analytics tools to enhance feature prioritization, it aligns well with improving our core product's data-driven aspects. I recommend building and launching the **Integrated Analytics Dashboard**.

## How it works

```
src/
  agents/feedback-analyst.ts   # Mastra Agent: instructions + Ollama local model
  tools/fetch-board.ts         # createTool: fetch + parse a public board
  index.ts                     # entry point
tests/
  tools.test.ts                # integration test: real board → parsed posts
```

The agent is a plain Mastra `Agent` with one tool. The model is configured as a local OpenAI-compatible endpoint so there is no external dependency:

```ts
model: {
  id: "ollama/qwen2.5:3b",
  url: "http://localhost:11434/v1",
}
```

## Tests

```bash
npm test   # hits the real public board; asserts parsed posts
```

## License

MIT
