# Harbor Learning Studio

A responsive, browser-only course for adults with no technical background, with 36 illustrated and animated lessons, 72 practice questions, and a 36-question final exam. Each concept has a familiar picture, an everyday comparison, and three plain-language points. Doorbells, shopping lists, recipes, photos, gardening, and travel explain the ideas. A recipe-finding helper provides a shared example of how software tools work together. The course needs no paid API, learner account, external font, analytics, or backend.

## Run and build

Use Node.js 20 or newer. Run `npm ci` to install the locked dependencies. Run `npm run build` to bundle the browser code and create deployable files in `dist/`. Run `npm run dev` and open http://127.0.0.1:4173. Run `npm test` for teaching content, scene coverage, scoring, and persistence checks. The browser uses Three.js; esbuild prepares the static bundle. Assets are served with the course rather than fetched from a third-party CDN.

## Deploy with GitHub and Vercel

Import this repository into Vercel. Framework: Other. Build command: `npm run build`. Output directory: `dist`. The repository includes these settings in `vercel.json`. No environment variables are required. GitHub source may stay private while the deployment is public.

## Learning features

- A 14-lesson essentials path, a 22-lesson build-app path, and all 36 lessons to explore freely. Path selection is saved and lesson navigation follows it. Five chapters, search, chapter filters, direct lesson URLs, a linked system map, and side-by-side comparisons explain how tools differ.
- Every lesson has its own generated 960×640 WebP illustration with alternative text and HTML explanations. The pictures use familiar objects rather than embedded technical labels. Catalog thumbnails load lazily; the selected lesson image loads with priority. All artwork is served locally with the course. Generation happened during authoring, using the built-in image generator; the website makes no image-generation requests.
- A short main lesson: one plain sentence, a familiar picture, a learner-controlled activity, an essential limitation, and a two-question check. Read the picture, full explanations, glossary, code, and source links expand when wanted. Each of the 36 concepts has a tailored hands-on teaching simulation using sample data; the controls actually change the shown result, with no live AI or external service requests.
- Authored Three.js scenes include a friendly animated character, everyday books, website panels, text pieces, related-meaning groups, and project save points. Lighting and shadows show depth. “Closer look” focuses on the active teaching part; “See whole scene” returns to the overview, and “Reset view” restores the camera. Dragging and keyboard-accessible view controls also explore the scene.
- The optional 3D section creates its renderer when opened and destroys it when closed. Lessons start paused at the first stage. “Watch this step” plays only the selected stage, then stops; “Next step” advances when the learner is ready. Each stage names a specific thing to watch and explains the visible objects. The three scene stages and the explanation cards stay synchronized. Pause, replay, manual steps, a global reduced-motion option, and operating-system reduced-motion support let learners set their own pace.
- Two independently checked questions per lesson with feedback, explanations, retries, and lesson reset. Completion requires both correct; the interface describes this as a quick check rather than comprehensive mastery. Questions use plausible choices and practical decisions.
- One application scenario per concept in the final exam. All 36 answers are required for submission; results include a score, correct answers, explanations, and lesson links. Target: 80%.
- Progress, selected learning path, quiz answers, and exam state persist in localStorage. Adding lessons retains existing answers, and the expanded exam requires the new questions too. If existing questions are rewritten, they do not inherit checked answers from the earlier quiz: the update keeps completed lessons, last lesson, and motion preferences, refreshes old question/exam answers, and explains this once in the interface. Persistence is per browser/device and may be cleared by private browsing or browser settings. No cross-device synchronization. Storage failure leaves the course usable with an explicit status message.
- Responsive layouts, keyboard controls, semantic forms, visible focus, text explanations alongside the scenes, and a global reset confirmation. WebGL is required for 3D rendering; the text lessons and quizzes remain available when graphics cannot initialize.

## Scope

This is an educational course. Its example helper illustrates how an app could search recipe books and explain the results. The course itself does not upload documents or connect to an AI model. The code snippets are optional reading; learners can follow every lesson without coding.

## Maintain

`course.js` contains teaching and question data with primary-documentation links. `illustrations.js` contains the picture explanations and accessible descriptions, with artwork in `assets/illustrations/` and generation prompts in `assets/illustration-prompts.json`. `learning.js` defines paths, concept kinds, and comparisons; `activities.js` and `activities.css` implement the 36 scoped teaching simulations; `diagrams.js` implements the Three.js scenes; `app.js` implements navigation and interactions; `state.js` owns persistence/scoring; `style.css` provides responsive design. The build checks that all lesson artwork exists. GitHub Actions installs the locked dependencies, runs tests, and builds every push and pull request.

Ten added concepts cover frontend, backend, servers, databases, cloud computing, frontier models, multimodal models, open weights, learned parameters, and hallucinations. The original lesson IDs, order, practice questions and exam answers are retained. The expanded exam keeps earlier answers but requires the additional questions before submission. Counts and score denominators are derived from lesson data.
