# Harbor — AI & Software, Made Clear

A responsive, browser-only course with 26 animated lessons, 52 practice questions, and a 26-question final exam. Original teaching content and procedural Three.js scenes explain a local ship-manual assistant and its 3D avatar. The course needs no paid API, learner account, external font, analytics, or backend.

## Run and build

Use Node.js 20 or newer. Run `npm ci` to install the locked dependencies. Run `npm run build` to bundle the browser code and create deployable files in `dist/`. Run `npm run dev` and open http://127.0.0.1:4173. Run `npm test` for teaching content, scene coverage, scoring, and persistence checks. The browser uses Three.js; esbuild prepares the static bundle. Assets are served with the course rather than fetched from a third-party CDN.

## Deploy with GitHub and Vercel

Import this repository into Vercel. Framework: Other. Build command: `npm run build`. Output directory: `dist`. The repository includes these settings in `vercel.json`. No environment variables are required. GitHub source may stay private while the deployment is public.

## Learning features

- Five chapters, search, chapter filters, a linked system map, and direct lesson URLs using URL hashes.
- Real Three.js scenes with procedural geometry, materials, lighting, and animated visual metaphors for each concept. Explore scenes by dragging or using keyboard-accessible rotate/reset controls. Each lesson has three teaching stages, pause, replay, manual steps, a global reduced-motion option, and operating-system reduced-motion support.
- Two independently checked questions per lesson with feedback, explanations, retries, and lesson reset. Mastery requires both correct.
- One application scenario per concept in the final exam. All 26 answers are required for submission; results include a score, correct answers, explanations, and lesson links. Target: 80%.
- Progress, quiz answers, and exam state persist in localStorage. Persistence is per browser/device and may be cleared by private browsing or browser settings. No cross-device synchronization. Storage failure leaves the course usable with an explicit status message.
- Responsive layouts, keyboard controls, semantic forms, visible focus, text explanations alongside the scenes, and a global reset confirmation. WebGL is required for 3D rendering; the text lessons and quizzes remain available when graphics cannot initialize.

## Scope

This is an educational course, not a functioning ship-maintenance assistant. It never uploads manuals or connects to a local model. Examples and pseudocode explain a potential architecture; real equipment instructions must be checked against the correct original manual and revision.

## Maintain

`course.js` contains all teaching and question data with primary-documentation links. `diagrams.js` implements the Three.js scenes; `app.js` implements navigation and interactions; `state.js` owns persistence/scoring; `style.css` provides responsive design. GitHub Actions installs the locked dependencies, runs tests, and builds every push and pull request.
