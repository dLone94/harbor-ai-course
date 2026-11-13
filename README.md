# Harbor — AI, explained

A browser-only course for beginners: **48 lessons, 96 practice questions, a game, Bug Hunt (find bugs and check AI fixes), and a step-by-step Python course (read and write real code)**. No account, no paid AI calls. Progress stays on this browser.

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

`live.js` adds motion that answers the reader on every screen: an unbroken ribbon of light follows the mouse (drawn through every position the mouse reports, so it has no gaps at any speed) and sheds a few sparks, buttons spark when pressed, blocks rise into focus as they scroll into view, cards lean toward the pointer, and a right answer, a finished game level or a change of page sets off a burst of light (the neural field pulses with it). It draws on one transparent canvas that never takes clicks and only animates while something is moving. With reduced motion none of it runs.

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

The **23-lesson AI basics** path covers model foundations, behavior and training, grounding, and tool use. The **25-lesson app-building** path covers the screen, services, storage, languages, publishing tools, and how the moving graphics are drawn (canvas, WebGL, GPU, shaders, particle systems). Each has a separate scoped review; the full review has 43 questions.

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

## Build with AI: Learn Python

**Learn Python** (`#python`) teaches reading and writing Python from zero. Twelve lessons (175 steps) go from `print()` to small programs of 10 to 20 lines: numbers, variables, text, `input()`, `if` / `elif` / `else`, lists, `for`, `while`, functions, dictionaries, and a last lesson that combines them. Nothing is locked.

Each lesson is a row of small steps of three kinds:

- **Learn.** A few plain sentences about one idea, next to an example the learner can step through, change and run again.
- **Read code.** “What does this code print?” with the mistakes beginners really make as the wrong answers. After answering, the code can be run to see why.
- **Write code** (or **Fix the bug**). A small task in an editor with line numbers. “Run and check” runs the program and compares what it printed with what the solution prints, side by side, and says what kind of difference it found (nothing printed, only capital letters, only spaces, too few lines…). Two hints, then a solution, are always available.

Every lesson ends with a **practice set**: five short programs typed from an almost empty editor, from a warm-up to one that combines the lesson's ideas. The solution can be read there, but not filled in with a button.

The panel beside every step is the heart of the course. **Step through it** runs one line per press (and can go back): the line is highlighted, one sentence says what it did (“Saves 'Ana' under the name name.”, “The condition is False, so the indented lines under it are skipped.”, “Jumps into the function area with w = 3, h = 4.”), the **Output** box shows what has been printed so far and the **Memory** box shows every variable with its value and kind. A program that calls `input()` asks the learner to type the answer.

- **Piece by piece.** A box under the code explains every part of one line and why it is written there (“`print` The instruction for showing something in the output.”, “`( )` Brackets right after a name mean: do it now…”, “`=` Saves the value on its right under the name on its left. It does not mean “is equal to”.”). It follows the line that just ran while stepping, the line that is tapped in an example, and the line under the cursor while typing. `python/explain.js` builds it from the line itself, so it also works for the learner's own code.
- **Math help.** Code with numbers in it should not stop a learner who is unsure about math. Every step that calculates, compares or counts (137 of the 175) has a box that works out the sums of that very task in small steps, with nothing skipped, so that only the Python is left to do. Under it, the math ideas it relies on are explained in plain words with small numbers (the average, whole groups and what is left over, percent, rounding, which part is worked out first, positions that start at 0, what `range()` gives…). A “what does it print” question shows the worked sums only after it is answered. The ideas live in `python/math-help.js`, a step's own sums in its `math` field, and the tests recompute every sum written in either.
- **Plain-word mistakes.** Errors name the line and say what is missing and where (“Something is missing between "Total:" and 5. Inside brackets, two things need a comma between them, like this: "Total:", 5”, “I don’t know the name “prnt”. Did you mean “print”?”, “Python writes “else if” as one word: elif”). Nothing says “SyntaxError”. Real Python that the small interpreter lacks (`try`, `class`, `import`…) is named as such instead of being called a mistake.
- **Right answers are not rejected for the wrong reasons.** Curly quotes and long dashes typed by phone and Mac keyboards are turned into plain ones; a question shown with `print()` before a bare `input()` is not compared; test calls copied under a function run once; look-alike letters from another alphabet are pointed out. A required piece of code (`mustUse`) is only checked where the task itself asks for it. On touch screens a row of code keys (quotes, brackets, colon, indent) sits under the editor.
- **How it runs.** The site forbids `eval` and downloads from elsewhere, so `python/runner.js` is a small Python interpreter written for the course: a tokenizer with indentation, a parser and a step-by-step evaluator for everyday Python (ints and floats that print like Python's, f-strings, text and list methods, slices, tuples, dictionaries, default and named arguments, `input`). While it runs it reports what each line did and the variables after it. `python/check.js` runs a program once and keeps every moment (which is what makes stepping back possible) and checks exercises; `python/narrate.js` turns a moment into a sentence.
- **Lessons are data.** `python/lessons/*.js` hold the steps; the format is described at the top of `01-print.js`. `tests/python-course.test.mjs` runs every example, proves that the marked answer of each question is what the code really prints, and that every solution passes its own check while the starter code does not.
- `python/view.js` is the screens, `python/state.js` the saved progress and exercise code (`harbor-python-v1`).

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
- `activities.js` implements the 48 prepared practice activities. `lesson-visuals.js` supplies 32 SVG explanations in the same dark palette; `diagrams.js` provides the remaining Three.js views.
- `illustrations.js` describes local pictures and comparison illustrations. `simple-terms.js` supplies each term's comparisons, app example and the three captions of its picture; `simple-term-view.js` displays the explanation card and the term pop-ups in Bug Hunt.
- `term-scenes.js` describes the **Watch it happen** pictures: for each of the 48 terms, three steps of its own mechanism (text splitting into tokens, a request travelling between programs, a network, clusters of meaning) as simple marks on a 320 × 195 board. `term-stage.js` draws those marks with particles of light, in the same style as the homepage story, and morphs them from step to step; words sit on top as ordinary text. It is a drawing, not a live AI or service call.
- `app.js` owns routing and lesson controls; `state.js` validates, migrates, and saves course progress. The `bughunt*` modules own the Bug Hunt game and its separate saved stars.

## Deployment

Vercel uses `npm run build` and serves `dist` as configured in `vercel.json`. The learning app needs no backend, AI credentials, database, or analytics. Deployment authentication is separate from the learner experience. A passing local build does not establish publication; verify the returned deployment URL separately.

Codex and Claude Code examples concern apps or experiments the learner controls. They do not imply that either assistant internally uses every technology taught here. The course itself does not perform real inference, training, repository changes, or deployment for learners.
