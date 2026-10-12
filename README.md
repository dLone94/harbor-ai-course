# Harbor Learning Studio

A responsive, browser-only course for adults with no technical background, with 26 illustrated and animated lessons, 52 practice questions, and a 26-question final exam. Each concept has a familiar picture, an everyday comparison, and three plain-language points. Doorbells, shopping lists, recipes, photos, gardening, and travel explain the ideas. A recipe-finding helper provides a shared example of how software tools work together. The course needs no paid API, learner account, external font, analytics, or backend.

## Run and build

Use Node.js 20 or newer. Run `npm ci` to install the locked dependencies. Run `npm run build` to bundle the browser code and create deployable files in `dist/`. Run `npm run dev` and open http://127.0.0.1:4173. Run `npm test` for teaching content, scene coverage, scoring, and persistence checks. The browser uses Three.js; esbuild prepares the static bundle. Assets are served with the course rather than fetched from a third-party CDN.

## Deploy with GitHub and Vercel

Import this repository into Vercel. Framework: Other. Build command: `npm run build`. Output directory: `dist`. The repository includes these settings in `vercel.json`. No environment variables are required. GitHub source may stay private while the deployment is public.

## Learning features

- Five chapters, search, chapter filters, a linked system map, and direct lesson URLs using URL hashes.
- Every lesson has its own generated 960×640 WebP illustration with alternative text and HTML explanations. The pictures use familiar objects rather than embedded technical labels. Catalog thumbnails load lazily; the selected lesson image loads with priority. All artwork is served locally with the course. Generation happened during authoring, using the built-in image generator; the website makes no image-generation requests.
- A beginner learning path in every lesson: a plain-language purpose, an everyday analogy, why it matters, three short explanations, a small glossary, and one takeaway. Code examples and primary documentation are optional further reading.
- Authored Three.js scenes include a friendly animated character, everyday books, website panels, text pieces, related-meaning groups, and project save points. Lighting and shadows show depth. “Closer look” focuses on the active teaching part; “See whole scene” returns to the overview, and “Reset view” restores the camera. Dragging and keyboard-accessible view controls also explore the scene.
- Lessons start paused at the first stage. “Watch this step” plays only the selected stage, then stops; “Next step” advances when the learner is ready. Each stage names a specific thing to watch and explains the visible objects. The three scene stages and the explanation cards stay synchronized. Pause, replay, manual steps, a global reduced-motion option, and operating-system reduced-motion support let learners set their own pace.
- Two independently checked questions per lesson with feedback, explanations, retries, and lesson reset. Mastery requires both correct.
- One application scenario per concept in the final exam. All 26 answers are required for submission; results include a score, correct answers, explanations, and lesson links. Target: 80%.
- Progress, quiz answers, and exam state persist in localStorage. Persistence is per browser/device and may be cleared by private browsing or browser settings. No cross-device synchronization. Storage failure leaves the course usable with an explicit status message.
- Responsive layouts, keyboard controls, semantic forms, visible focus, text explanations alongside the scenes, and a global reset confirmation. WebGL is required for 3D rendering; the text lessons and quizzes remain available when graphics cannot initialize.

## Scope

This is an educational course. Its example helper illustrates how an app could search recipe books and explain the results. The course itself does not upload documents or connect to an AI model. The code snippets are optional reading; learners can follow every lesson without coding.

## Maintain

`course.js` contains teaching and question data with primary-documentation links. `illustrations.js` contains the picture explanations and accessible descriptions, with artwork in `assets/illustrations/` and generation prompts in `assets/illustration-prompts.json`. `diagrams.js` implements the Three.js scenes; `app.js` implements navigation and interactions; `state.js` owns persistence/scoring; `style.css` provides responsive design. The build checks that all lesson artwork exists. GitHub Actions installs the locked dependencies, runs tests, and builds every push and pull request.
