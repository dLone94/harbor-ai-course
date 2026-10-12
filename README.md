# Harbor Learning Studio

A responsive, browser-only course for people without a technical background: 36 lessons, 72 practice questions, and a 36-question final exam. Plain explanations, generated AI coding illustrations, moving Three.js stories, and learner-controlled activities introduce software and AI concepts through Codex and Claude Code tasks on a simple Notes app.

## Run and build

Use Node.js 20 or newer. Run `npm ci`, `npm test`, and `npm run build`. Run `npm run dev` to preview http://127.0.0.1:4173. Three.js and the app are bundled locally with esbuild. The build copies only the 36 referenced illustrations into the deployable assets.

## Deployment

GitHub stores versioned source. Vercel builds with `npm run build` and serves `dist`, configured in `vercel.json`. No environment variables, learner accounts, AI API keys, paid APIs, database, analytics, or backend are required. The learning site is public while its source repository can remain private.

## Learning features

- A 14-lesson AI essentials path, a 22-lesson app-building path, five chapters, searchable lessons, direct lesson links, a system map, and five comparisons. Selected paths and progress persist in this browser.
- Each lesson has a distinct generated 960×640 WebP illustration, alternative text, and three HTML points explaining the picture. AI coding screens are conceptual teaching illustrations, not replicas of a product UI. Images were generated during authoring with the built-in image tool; visiting the course never calls an image service.
- All 36 authored Three.js stories show literal AI/software processes across three named stages. Lesson scenes open automatically and animate unless the learner or device requests reduced motion. A complete story lasts 24 seconds and repeats. Pause/resume preserves position; replay begins at step 1. Selecting a numbered step pauses for inspection. Explicit Play remains available in reduced-motion mode.
- Closing the 3D section disposes its renderer; reopening creates one. Offscreen/background scenes suspend their frame loop. Desktop shows the whole process; the mobile focused view keeps the active objects readable. Orbit, closer-look, overview, and reset controls are keyboard accessible. Text and quizzes remain available when WebGL cannot initialize.
- Each lesson includes a tailored activity using prepared sample data, a practical prompt to copy into Codex or Claude Code, a glossary, optional code, primary-source reading, and an essential limitation. The activities send nothing to an AI account.
- All 72 practice questions and 36 exam scenarios concern AI coding tasks: building components, checking requests, supplying relevant context, reading evidence, testing generated changes, and reviewing project history. Feedback explains each answer. Practice supports retry and reset; the exam requires all answers, scores them, explains every result, and supports retaking.
- The quiz revision is 3. Since these questions replace earlier scenarios, migration preserves completed lessons, path, last lesson, and motion preference while clearing old practice/exam answers. A dismissible notice explains the refresh. New answers and exam state save normally. Storage is per browser/device; unavailable storage is reported without blocking use.
- Responsive phone/tablet/desktop layouts, semantic inputs, visible focus, text explanations, pause/reduced-motion controls, and a confirmation before resetting all progress.

## Accuracy and scope

Codex and Claude Code are coding assistants that can help inspect files, implement changes, and run available checks with appropriate access. They can help build apps using the technologies taught here; this does not imply either product uses every technology internally.

PyTorch, fine-tuning, Ollama, parameters, and open-weight lessons describe separate model experiments or local-model apps. Asking a coding assistant to write code is not fine-tuning that assistant. Frontier-model comparisons use invented illustrative results and do not rank real providers. Token splits, number lists, and scores are explicitly illustrative. Multimodal support depends on the model and surface. Tool access does not by itself grant permission for every action.

The course itself is an educational static app. It does not run real AI inference, training, account actions, code execution, repository changes, or deployment on a learner’s behalf.

## Maintain

`course.js` owns explanations, prompts, questions, and primary reading links. `learning.js` owns paths, kinds, and comparisons. `illustrations.js` owns picture descriptions and local asset references; the public prompt set is `assets/illustration-prompts.json`. `diagrams.js` implements the 36 Three.js stories and playback. `activities.js` and `activities.css` implement teaching activities. `app.js` owns routing and controls; `state.js` owns persistence/scoring; `style.css` owns layout. GitHub Actions installs locked dependencies, tests, and builds.
