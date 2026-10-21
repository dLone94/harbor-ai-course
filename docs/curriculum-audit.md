# Curriculum audit and four-part lesson contract

## Starting point

The inspected course contained 36 lesson objects in `course.js`. Each object combined a stable `id`, title, chapter, animation metadata, explanations, two practice questions, and one exam question. Supporting files separated learning paths (`learning.js`), illustrations (`illustrations.js`), short companion explanations (`simple-terms.js`), and browser-local progress (`state.js` and `project-state.js`).

Original slugs, in saved full-review order:

```
javascript, nodejs, threejs, react, nextjs, typescript,
python, fastapi, api, sdk, pytorch, ollama, llm, tokens,
context, inference, rag, embeddings, vector-db, mcp,
agents, finetuning, git, github, npm, vercel, frontend,
backend, server, database, cloud, frontier-model,
multimodal, open-weights, parameters, hallucinations
```

The course already covered most requested concepts. Dedicated introductions were missing for prompts, system prompts, API keys, self-attention, pre-training, temperature, and structured JSON output. Embeddings and fine-tuning existed but were placed in the app-building path rather than the AI foundations path.

## Teaching schema

Every lesson now exposes the same explicit `learning` object, authored in `lesson-framework.js`:

```js
{
  hook: "One plain-English sentence using a familiar comparison.",
  whyItMatters: "One or two sentences describing a real encounter.",
  comparison: {
    beforeLabel: "Request → service",
    before: "A concrete input or before state.",
    afterLabel: "Response → app",
    after: "A concrete output or after state.",
    caption: "The connection and any important limit of the example."
  },
  comesAfter: ["llm", "prompt"],
  unlocks: ["tokens", "json", "agents"]
}
```

Each of the 43 lessons has a distinct hook, relevant callout, concrete comparison, and authored connections. LLM is the starting concept and therefore has an empty prerequisite list. All prerequisite references resolve to existing lessons, and the prerequisite graph has no cycles. Links are learning recommendations, not locks: learners can explore in any order.

`course.js` attaches this contract and uses the hook and callout for existing `oneSentence`, `tagline`, and `whyItMatters` consumers. The other existing metadata remains available for the detailed explanations, existing illustrations, animations, and checks. The API definition now explains request/response exchange, keys, and why secret keys stay on a trusted server.

## Added concepts

Seven lessons append after the original 36 in `core-lessons.js`:

| Slug | Teaching focus | Important distinction |
| --- | --- | --- |
| `prompt` | Give the task, relevant information, and a checkable result | More words or confidence do not guarantee accuracy |
| `system-prompts` | Shared role and behaviour instructions | Instructions are not enforced access controls |
| `api-keys` | Identify a caller and check protected access | A secret key stays on a trusted server; valid credentials do not guarantee success |
| `attention` | Combine weighted relationships within available context | Attention is calculation, not awareness or a trace of guaranteed reasoning |
| `pretraining` | Broad learning before use versus answering now | Training changes learned weights; ordinary inference uses them |
| `temperature` | Adjust sampling variety | Variety is separate from truth and exact repeatability |
| `json` | Return named fields that software can validate | Valid shape does not prove valid facts or authorised actions |

Each added lesson includes two authored practice questions, one exam question, explanations for every answer choice, a learning outcome, source references, a companion explanation, and specific three-stage visual captions. The new illustrations are accessible comparison diagrams with their own metadata, rather than unrelated reused artwork.

## Preserving learning records

The first 36 lesson IDs and their order are retained. Their practice questions and exam questions are unchanged by the curriculum content work, including the existing MCP-specific question revision. The seven new exam items append, so old full-course exam indices keep their meaning. The new lesson quizzes add 14 practice questions and seven exam items, for totals of 86 and 43.

Learning-path changes require remapping old path-review answers by lesson identity. That migration is implemented in `state.js`; the existing storage key and browser-local storage approach remain in place. Guided project data stays separate. This content does not introduce accounts, external model requests, or paid calls.

## Accuracy boundaries kept visible

- Token splitting is explicitly an illustrative approximation, not a provider tokenizer or billing count.
- A context window is temporary working input, not permanent learned memory.
- A generated API response and token usage are mock examples, not actual provider measurements.
- RAG supplies relevant source text and can still retrieve or interpret it incorrectly.
- Fine-tuning changes learned settings; it is not a substitute for looking up a current policy.
- Attention examples are simplified relationships, not measurements of a model’s internal attention.
- Low temperature does not guarantee truth or identical output across runs.
- Keys, system instructions, output schemas, and permission checks have distinct jobs.
- “Open weights” does not imply unrestricted rights or publication of all training data and code.
