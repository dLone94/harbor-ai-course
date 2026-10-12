# Harbor Learning Studio

A responsive, browser-only course for people without a technical background. Version 7 contains 36 lessons, 72 practice questions, and a 36-question final exam. Plain explanations, AI coding illustrations, animated diagrams, selected Three.js scenes, and learner-controlled activities introduce software and AI concepts through practical coding-assistant tasks.

## Run and build

Use Node.js 20 or newer. Run `npm ci`, `npm test`, and `npm run build`. Run `npm run dev` to preview http://127.0.0.1:4173. esbuild bundles the application as ES modules with code splitting; the Three.js renderer is loaded when a lesson needs it. The build copies the lesson styles and the 36 referenced illustrations into `dist`. Serve the entire output directory, including `dist/chunks`.

## Deployment

GitHub stores versioned source. Vercel builds with `npm run build` and serves `dist`, configured in `vercel.json`. No environment variables, learner accounts, AI API keys, paid APIs, database, analytics, or backend are required. The learning site is public while its source repository can remain private.

## Learning features

- A 14-lesson AI essentials path starts with the language model and its working context, before introducing tools and connections. A 22-lesson app-building path starts with frontend, backend, server, and storage before introducing code tools. Searchable lessons, direct links, a system map, and five comparisons support later reference. Selected paths and progress persist in this browser.
- Each lesson separates understanding, watching, and practice into three tabs. A clear learning outcome, plain definition, illustrated explanation, and an additional practical example introduce the concept before the learner uses an animation or checks their understanding. Glossary terms and technical details remain available without dominating the lesson.
- Each lesson has a distinct generated 960×640 WebP illustration, alternative text, and three HTML points explaining the picture. AI coding screens are conceptual teaching illustrations, not replicas of a product UI. Images were generated during authoring with the built-in image tool; visiting the course never calls an image service.
- Twenty concepts use readable SVG diagrams to show cause and effect such as token splitting, context packing, request and reply travel, document retrieval, branch history, and training updates. Sixteen concepts retain Three.js scenes where a spatial presentation supports the lesson. Both renderers use three named steps with synchronized descriptions, pause, replay, and manual inspection. Reduced-motion preferences are respected; learners can explicitly start playback.
- Animation runs in the Watch view. Three.js is loaded on demand, and leaving the scene releases its renderer. Offscreen or background scenes suspend their animation work. SVG explanations do not require WebGL; text and quizzes also remain available if a Three.js scene cannot initialize. The 3D views provide keyboard-operable camera controls.
- Each lesson includes a tailored activity using prepared sample data, a practical prompt to copy into Codex or Claude Code, a glossary, optional code, primary-source reading, and an essential limitation. The activities send nothing to an AI account.
- All 72 practice questions and 36 exam scenarios concern AI coding tasks: building components, checking requests, supplying relevant context, reading evidence, testing generated changes, and reviewing project history. The 324 choice-specific explanations address why each particular action fits or misses the question. Practice supports retry and reset; the exam requires all answers, scores them, explains every result, and supports retaking.
- The quiz revision is 4. Migration from earlier questions preserves valid completed lessons, selected path, last lesson, and motion preference while clearing obsolete practice/exam answers. A dismissible notice explains the refresh. An explicit start or valid saved progress enables resuming; new learners begin at LLM. Unknown lesson IDs and malformed answer indices are discarded. New answers and exam state save normally. Storage is per browser/device; unavailable storage is reported without blocking use.
- Responsive phone/tablet/desktop layouts, semantic inputs, visible focus, text explanations, pause/reduced-motion controls, and a confirmation before resetting all progress.

## Accuracy and scope

Codex and Claude Code are coding assistants that can help inspect files, implement changes, and run available checks with appropriate access. They can help build apps using the technologies taught here; this does not imply either product uses every technology internally.

PyTorch, fine-tuning, Ollama, parameters, and open-weight lessons describe separate model experiments or local-model apps. Asking a coding assistant to write code is not fine-tuning that assistant. Frontier-model comparisons use invented illustrative results and do not rank real providers. Token splits, number lists, and scores are explicitly illustrative. Multimodal support depends on the model and surface. Tool access does not by itself grant permission for every action.

The course itself is an educational static app. It does not run real AI inference, training, account actions, code execution, repository changes, or deployment on a learner’s behalf.

## Maintain

`course.js` owns outcomes, explanations, prompts, questions, choice-specific feedback, and primary reading links. `learning.js` owns paths, kinds, and comparisons. `illustrations.js` owns picture descriptions and local asset references; the public prompt set is `assets/illustration-prompts.json`. `lesson-visuals.js` and `lesson-visuals.css` implement the 20 SVG explanations. `diagrams.js` supplies Three.js scenes and playback for the remaining lesson views. `activities.js` and `activities.css` implement teaching activities. `app.js` owns routing, tabs, and controls; `state.js` owns persistence/scoring; `style.css` owns layout. GitHub Actions installs locked dependencies, tests, and builds.

Unit checks cover course and feedback completeness, question scoring, restoration and migration of progress, invalid saved values, path coverage, and activity contracts. Browser verification must additionally inspect the actual visible animation, tabs, controls, quiz feedback, exam, and phone layout before a release. A successful local build is not proof that a new version has been deployed; verify the public result separately.
