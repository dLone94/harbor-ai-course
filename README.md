# Harbor — AI, explained

A browser-only course for beginners: **43 lessons, 86 practice questions, and a five-mission guided project**. No account, no paid AI calls. Progress stays on this browser.

## Develop and verify

Use Node.js 20 or newer:

```sh
npm ci
npm test
npm run build
npm run dev
```

The development server serves `dist` on port 4173 by default (`PORT` can override it). Build after source changes. Serve the complete output directory, including `assets` and `chunks`. esbuild loads Three.js on demand when a lesson needs it.

For the optional full browser regression, install Playwright outside the repository and point the runner at its module:

```sh
HARBOR_PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs node tests/curriculum.browser.mjs
```

The runner uses `/usr/bin/chromium` by default and starts/stops its own local server. It checks all lesson frameworks, map links, simulations, saved progress migration, quizzes, reviews, mobile layouts, reduced motion, and absence of external service requests. Unit tests cover data contracts, scoring, state validation, migration, simulations, and the guided project.

Run `tests/design.browser.mjs` with the same `HARBOR_PLAYWRIGHT_MODULE` setting for the visual interface checks. It captures desktop and phone screenshots, checks the homepage voyage, and exercises layout and text contrast across learning, projects, reviews, and dialogs.

## Visual design

The homepage opens with the **voyage**: one question followed through four steps by a WebGL particle field. About 38,000 particles (18,000 on small or low-power devices) spell the question, re-form as one tile per token, become a small network, and settle into a space of all 43 lessons. Scrolling moves between the steps; the buttons on the right jump to a step or play a tour. It is a teaching picture with prepared pieces, numbers and percentages, not a trace of a real model, and it calls no service.

`voyage.js` holds the markup, the shaders and the mount/dispose controller; `voyage.css` holds every style, because the site's `style-src 'self'` policy forbids inline style attributes (the script only sets positions and opacities through the CSSOM). The voyage follows the Reduce motion button and the device setting: with motion reduced there is no fly-in, drift, pointer ripple or tour, and steps change without flight. Without WebGL the same four steps render as an ordinary stacked section.

Below the voyage, and on every other route, Harbor keeps its graphite, ivory, and amber field-guide design: two learning paths, featured concepts, a project workspace, and a searchable concept index. Nothing uses external images or services.

Manrope, IBM Plex Mono and Geist (voyage only) are self-hosted in `assets/fonts`; their SIL Open Font Licenses are included there. `studio.css` owns the shared interface and `home-view.js` and `home-studio.css` own the rest of the homepage. The existing navigation, illustrations, simulations, quizzes, and browser-local progress remain available.

## Learning design

Every lesson follows the same four-part framework:

1. One plain-English sentence connects the concept to an everyday metaphor.
2. A short **Why it matters** callout describes where the learner encounters it.
3. An input/output comparison makes the concept concrete.
4. **Comes after** and **Unlocks / Next up** pills link related lessons.

The Understand, Watch it work, and Try & check views keep prepared activities, animations, and two-question checks available. A native disclosure keeps deeper explanations, pictures, glossary terms, and source links one click away while the core framework and sandbox stay visible. The continuous MCP lesson retains its dedicated accessible SVG explanation within the same shared framework. The original 36 local WebP illustrations remain; seven new concepts use authored comparison cards and SVG explanations. The new lessons are prompts, system prompts, API keys, self-attention, pre-training, temperature, and structured output (JSON).

The **23-lesson AI basics** path covers model foundations, behavior and training, grounding, and tool use. The **20-lesson app-building** path covers the screen, services, storage, languages, and publishing tools. Each has a separate scoped review; the full review has 43 questions.

**How it fits** groups every concept into four clickable stages: Input & Packaging, The Brain, Grounding & Memory, and Real-World Action. Completion checkmarks come from saved lesson results. This is a conceptual map, not a claim that training happens during every request.

## Local micro-sandboxes

- **API / API keys:** choose a prepared prompt, toggle a pretend key, and send an animated request. Inspect a 200 reply with estimated token usage or a friendly 401 response.
- **Tokens:** type text and inspect colored pieces and character/token counts. This lossless teaching splitter is approximate, not a provider tokenizer or billing estimator.
- **Temperature:** move a 0–1 slider between fixed focused and creative completions for the same prompt. Temperature changes variation, not truthfulness.
- **RAG / Hallucinations:** attach a fictional company fact sheet, highlight the exact retrieved sentence, and compare the grounded answer with an explicitly false prepared example. Retrieval does not guarantee accuracy.

These examples make no network requests and never need a real API key. Text is rendered safely, controls support keyboards, motion preferences are respected, and route changes cancel pending work.

## Progress and compatibility

`harbor-course-v1` in localStorage stores lesson answers, completed lessons, review answers, path selection, and motion preferences. `harbor-build-v1` stores guided-project missions, experiments, and its review separately. Storage failure is reported without blocking the lesson.

Original lesson IDs, quiz answers, and the first 36 full-review positions remain unchanged. The question revision remains 4. Review-order snapshots now associate numeric answer positions with stable lesson IDs. Existing 8.2 path answers migrate from their original 14/22 order; answers for embeddings and fine-tuning follow those lessons into the basics path. Expanded reviews require answers to their new questions before submission. Review resets remain independent; a confirmed global reset clears both course and project progress.

Older question revisions retain valid completed lessons and preferences while clearing obsolete answers. MCP retains its separate question revision. Unknown IDs and malformed saved values cannot create valid completion or submitted reviews.

## Source guide

- `course.js` retains the original lessons and quizzes; `core-lessons.js` adds seven core concepts.
- `lesson-framework.js` authors the four learning parts for every lesson. See `docs/curriculum-audit.md` for the content inventory.
- `learning.js` owns paths, concept labels, and scoped reviews; `learning-view.js` renders comparisons, connections, and the complete pipeline.
- `micro-sandboxes.js` and its stylesheet own the new local simulations.
- `activities.js` implements the 43 prepared practice activities. `lesson-visuals.js` supplies 27 SVG explanations; `diagrams.js` provides the remaining Three.js views.
- `illustrations.js` describes local pictures and comparison illustrations. `simple-terms.js` supplies brief companion explanations; `simple-term-view.js` displays the existing animated companions and project term popups.
- `app.js` owns routing and lesson controls; `state.js` validates, migrates, and saves course progress. The `project-*` modules own the guided project and its separate persistence.

## Deployment

Vercel uses `npm run build` and serves `dist` as configured in `vercel.json`. The learning app needs no backend, AI credentials, database, or analytics. Deployment authentication is separate from the learner experience. A passing local build does not establish publication; verify the returned deployment URL separately.

Codex and Claude Code examples concern apps or experiments the learner controls. They do not imply that either assistant internally uses every technology taught here. The course itself does not perform real inference, training, repository changes, or deployment for learners.
