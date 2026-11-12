# Harbor — AI, explained

A browser-only course for beginners: **43 lessons, 86 practice questions, and two games: Bug Hunt (find bugs and check AI fixes) and Python Trail (learn Python by steering a robot)**. No account, no paid AI calls. Progress stays on this browser.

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

The runner uses `/usr/bin/chromium` by default and starts/stops its own local server. It checks all lesson frameworks, map links, simulations, saved progress migration, quizzes, reviews, mobile layouts, reduced motion, and absence of external service requests. Unit tests cover data contracts, scoring, state validation, migration, simulations, and Bug Hunt.

Run `tests/design.browser.mjs` with the same `HARBOR_PLAYWRIGHT_MODULE` setting for the visual interface checks. It captures desktop and phone screenshots, checks the homepage voyage, and exercises layout and text contrast across learning, projects, reviews, and dialogs.

## Visual design

Every screen now shares the night-sky look of the homepage voyage: deep blue surfaces, a periwinkle accent, violet-to-cyan buttons and Geist headings, with the three.js neural field recolored to match. Away from Home, `spark-title.js` draws each page's main heading in particles: they fly in, settle into the heading's own letters, and the real heading fades in on top so the text stays crisp, selectable and readable by screen readers; a thin shimmer remains and ripples away from the pointer, and the particles re-form when the heading changes (another language, another game level). With reduced motion or without WebGL the heading simply shows. The small demo apps inside Bug Hunt keep their own light look on purpose.

`live.js` adds motion that answers the reader on every screen: sparks follow the mouse and come off buttons when pressed, blocks rise into focus as they scroll into view, cards lean toward the pointer, and a right answer, a finished game level or a change of page sets off a burst of light (the neural field pulses with it). It draws on one transparent canvas that never takes clicks and only animates while something is moving. With reduced motion none of it runs.

Three screens have a backdrop of their own (`backdrop.js`), drawn where the neural field otherwise sits: Build with AI shows a building site (a grid floor running into the distance, pulses along its lines, columns that rise), How it fits shows the signal's road (lanes of light through four gates, with the chosen stage's gate lit), and Reviews shows constellations whose lines draw themselves. One small particle system holds all three, so moving between these screens morphs one into the next; the neural field rests meanwhile. With reduced motion a single still frame is drawn.

Harbor Neural keeps the graphite, ivory and amber identity and adds a fixed, full-page three.js **neural field** (`neural-field.js`): seven layers of glowing nodes, links with flowing light, comet-trail tokens, word tokens drifting into the first layer, a cursor spotlight and shockwave bursts. It is symbolic art, not a trace of real model internals. Each route has its own camera framing; Signal Console and map stages light up their layers; lesson steps, quiz checks and route changes fire a burst. It loads after the first paint, pauses while the tab is hidden, slows to 12% with reduced motion (from the `#motion` button or the device setting) and hides itself if WebGL is unavailable.

`neural.css` (loaded last) holds the glass surfaces, pill navigation, amber glows and per-screen layouts, including phone breakpoints. The homepage opens with the voyage described below; the lesson Watch tab is a step player with Back / Next and step tabs; Bug Hunt pairs a mission panel with a small live app; reviews show a jump grid and a score ring. Manrope and IBM Plex Mono are self-hosted in `assets/fonts`; their SIL Open Font Licenses are included there.

The homepage opens with the **voyage**: one question followed through four steps by a WebGL particle field. About 38,000 particles (18,000 on small or low-power devices) spell the question, re-form as one tile per token, become a small network, and settle into a space of all 43 lessons. Scrolling moves between the steps; the buttons on the right jump to a step or play a tour. It is a teaching picture with prepared pieces, numbers and percentages, not a trace of a real model, and it calls no service. The example question and its labels follow the interface language (English or Bulgarian), so Home is drawn again when the language changes. Readers can also type a question of their own (40 characters): the particles scatter and re-form it, the app's teaching splitter cuts it into pieces, and the network gets one input per piece. In the model step a wave crosses the network, three guesses appear with their scores, and the best one joins an answer that grows word by word; for a typed question only a likely first word is shown, chosen from how the question opens, and the page says that no real model runs. Light trails and a two-size glow are drawn in extra render passes; a device that cannot provide them, or keeps missing frames, draws the plain particles instead.

`voyage.js` holds the markup, the shaders and the mount/dispose controller; `voyage.css` holds every style, because the site's `style-src 'self'` policy forbids inline style attributes (the script only sets positions and opacities through the CSSOM). While the voyage fills the window the neural field behind it is paused. The voyage follows the Reduce motion button and the device setting: with motion reduced there is no fly-in, drift, pointer ripple or tour, and steps change without flight. Without WebGL the same four steps render as an ordinary stacked section. Its display face, Geist (Latin and Cyrillic), is self-hosted in `assets/fonts` with its SIL Open Font License.

## Learning design

Every lesson follows the same four-part framework:

1. One plain-English sentence connects the concept to an everyday metaphor.
2. A short **Why it matters** callout describes where the learner encounters it.
3. An input/output comparison makes the concept concrete.
4. **Comes after** and **Unlocks / Next up** pills link related lessons.

Each lesson opens with an explanation card. A **How simple?** switch offers four levels from `explanations.js`: *Like I’m 5* (short sentences and everyday objects), *Plain words* (one sentence that explains the term in plain language, following the rule “Explain unfamiliar terms in plain language”), *Simple* (plain adult words with one example) and *More detail* (how it works, with every technical word explained). The choice is saved with progress and applies to every lesson. The easiest level hides the comparisons and app example. Under the text, **Watch it happen** plays a three-step picture of the same everyday comparison the *Like I’m 5* text uses, with one short caption per step.

The Understand, Watch it work, and Try & check views keep prepared activities, animations, and two-question checks available. A native disclosure keeps deeper explanations, pictures, glossary terms, and source links one click away while the core framework and sandbox stay visible. The continuous MCP lesson retains its dedicated accessible SVG explanation within the same shared framework. The original 36 local WebP illustrations remain; seven new concepts use authored comparison cards and SVG explanations. The new lessons are prompts, system prompts, API keys, self-attention, pre-training, temperature, and structured output (JSON).

The **23-lesson AI basics** path covers model foundations, behavior and training, grounding, and tool use. The **20-lesson app-building** path covers the screen, services, storage, languages, and publishing tools. Each has a separate scoped review; the full review has 43 questions.

**How it fits** groups every concept into four clickable stages: Input & Packaging, The Brain, Grounding & Memory, and Real-World Action. Completion checkmarks come from saved lesson results. This is a conceptual map, not a claim that training happens during every request.

## Local micro-sandboxes

- **API / API keys:** choose a prepared prompt, toggle a pretend key, and send an animated request. Inspect a 200 reply with estimated token usage or a friendly 401 response.
- **Tokens:** type text and inspect colored pieces and character/token counts. This lossless teaching splitter is approximate, not a provider tokenizer or billing estimator.
- **Temperature:** move a 0–1 slider between fixed focused and creative completions for the same prompt. Temperature changes variation, not truthfulness.
- **RAG / Hallucinations:** attach a fictional company fact sheet, highlight the exact retrieved sentence, and compare the grounded answer with an explicitly false prepared example. Retrieval does not guarantee accuracy.

These examples make no network requests and never need a real API key. Text is rendered safely, controls support keyboards, motion preferences are respected, and route changes cancel pending work.

## Build with AI: Bug Hunt

**Build with AI** (`#build`) is a game. Twelve short levels in three worlds (a task app, a cake shop, and notes and weather apps) each hide one bug in a small working app. Every level has three phases:

1. **Find the bug:** a user complains (“Something weird happens when I add a task.”). Use the app until the bug shows up. Each level has a par: going over it, or using the hint, costs a star.
2. **Report it:** choose the message for the pretend AI assistant. Vague or off-target reports get a funny, useless reply and cost a star; the clear one says what you did, what you expected and what happened.
3. **Check the fix:** the AI says “Fixed!” and a fresh copy of the app runs its fix. In eight levels that fix is only partial (spaces still make empty tasks, the − button still skips the total, search now fails on capitals, the key was only renamed…). Test it, then choose **Ship it** or **Still broken**. A wrong call costs a star.

Levels unlock in order and keep the best stars (up to 36). Each level links to the lessons it uses, and lessons link back to their level. Replies are prepared in `bughunt-data.js`; nothing is sent to an AI service. `bughunt-apps.js` runs the small apps in three modes (bug, partial fix, real fix), `bughunt.js` is the game screen, and `bughunt-state.js` validates the saved stars. Unit tests play every level's bug, partial fix and real fix.

## Build with AI: Python Trail

**Python Trail** (`#python`) teaches the Python language by using it. The learner writes real Python to walk the Harbor robot across a small map to a flag: collecting stars, opening gates by printing the right answer, and avoiding rocks. Eighteen levels in six worlds each add one idea: commands in order, `for` loops, variables and `print`, `if` / `else`, `while`, then `def`, parameters and lists.

- **Tap first, type later.** Worlds 1–2 are built by tapping ready-made lines into a program (move, indent, delete with buttons). From world 3 the learner types in a code box, with a few given lines and tappable pieces so phone keyboards are not a barrier.
- **Run and Step.** The current line is highlighted while the robot acts it out; Step runs one line at a time.
- **Plain-word mistakes.** Errors name the line and say what to do (“Line 1: This line needs a colon “:” at the end.”, “I don’t know the name “mov”. Did you mean “move”?”). Nothing says “SyntaxError”.
- **Code that really works.** Several levels run the same program on two maps, so hard-coded steps fail and `if` / `while` are needed. Short programs earn more stars (up to 54).
- **How it runs.** The site forbids `eval` and downloads from elsewhere, so `pytrail-python.js` is a small Python interpreter written for the game: a tokenizer with indentation, a parser and a step-by-step evaluator for the subset the levels teach (numbers, text, lists, variables, `if`/`elif`/`else`, `for`, `while`, `def`, `return`, `break`, `continue`, `print`, `range`, `len`, `str`, `int`). `pytrail-world.js` is the robot's world and its commands, `pytrail-data.js` the levels (each with a tested solution), `pytrail.js` the screens and `pytrail-state.js` the saved stars and code (`harbor-pytrail-v1`).

## Languages

The interface is available in **English (US)** and **Bulgarian** (EN / БГ in the top bar). English is the source text in every module. `i18n.js` loads `locales/bg.js` only when Bulgarian is chosen and translates what is rendered: each text node and readable attribute (`aria-label`, `placeholder`, `title`, `alt`) is looked up in the dictionary, and `locales/bg-patterns.js` handles text the app assembles from parts, such as “Lesson 02 / 23” or “What are tokens?”. Originals are kept, so switching back to English restores the page without a reload. Code samples, user input and the decorative canvas keep their own text.

The choice is saved with progress; without a saved choice the app follows the browser language. Manrope and IBM Plex Mono include Cyrillic subsets in `assets/fonts`, used only for Cyrillic characters. When you add or change English text, add its Bulgarian entry to `locales/bg.js` (the unit tests check that lessons, quizzes and explanations are covered).

## Progress and compatibility

`harbor-course-v1` in localStorage stores lesson answers, completed lessons, review answers, path selection, and motion preferences. `harbor-bughunt-v1` stores Bug Hunt stars separately (best stars per level, kept only for levels finished in order). The older `harbor-build-v1` project key is no longer read. If the course is open in two tabs, each tab adopts progress the other one saves. Storage failure is reported without blocking the lesson.

Original lesson IDs, quiz answers, and the first 36 full-review positions remain unchanged. The question revision remains 4. Review-order snapshots now associate numeric answer positions with stable lesson IDs. Existing 8.2 path answers migrate from their original 14/22 order; answers for embeddings and fine-tuning follow those lessons into the basics path. Expanded reviews require answers to their new questions before submission. Review resets remain independent; a confirmed global reset clears both course progress and Bug Hunt stars.

Older question revisions retain valid completed lessons and preferences while clearing obsolete answers. MCP retains its separate question revision. Unknown IDs and malformed saved values cannot create valid completion or submitted reviews.

## Source guide

- `course.js` retains the original lessons and quizzes; `core-lessons.js` adds seven core concepts.
- `lesson-framework.js` authors the four learning parts for every lesson. See `docs/curriculum-audit.md` for the content inventory.
- `learning.js` owns paths, concept labels, and scoped reviews; `learning-view.js` renders comparisons, connections, and the complete pipeline.
- `micro-sandboxes.js` and its stylesheet own the new local simulations.
- `activities.js` implements the 43 prepared practice activities. `lesson-visuals.js` supplies 27 SVG explanations in the same dark palette; `diagrams.js` provides the remaining Three.js views.
- `illustrations.js` describes local pictures and comparison illustrations. `simple-terms.js` supplies each term's comparisons, app example and the three captions of its picture; `simple-term-view.js` displays the explanation card and the term pop-ups in Bug Hunt.
- `term-scenes.js` describes the **Watch it happen** pictures: for each of the 43 terms, three steps of its own mechanism (text splitting into tokens, a request travelling between programs, a network, clusters of meaning) as simple marks on a 320 × 195 board. `term-stage.js` draws those marks with particles of light, in the same style as the homepage story, and morphs them from step to step; words sit on top as ordinary text. It is a drawing, not a live AI or service call. `scenes/kit.js` remains as the small SVG drawing kit used by Python Trail.
- `app.js` owns routing and lesson controls; `state.js` validates, migrates, and saves course progress. The `bughunt*` modules own the Bug Hunt game and its separate saved stars.

## Deployment

Vercel uses `npm run build` and serves `dist` as configured in `vercel.json`. The learning app needs no backend, AI credentials, database, or analytics. Deployment authentication is separate from the learner experience. A passing local build does not establish publication; verify the returned deployment URL separately.

Codex and Claude Code examples concern apps or experiments the learner controls. They do not imply that either assistant internally uses every technology taught here. The course itself does not perform real inference, training, repository changes, or deployment for learners.
