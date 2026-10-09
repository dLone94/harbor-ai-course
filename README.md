# Harbor — AI & Software, Made Clear

A responsive, browser-only course with 26 illustrated lessons, 52 practice questions, and a 26-question final exam. All content and assets are original text and procedural SVG; no paid API, account, external font, analytics, backend, or runtime dependency is required.

## Run and build

Use Node.js 20 or newer. Run `npm run dev` and open http://127.0.0.1:4173. Run `npm test` for content, diagram, scoring, and persistence checks. Run `npm run build` to create deployable files in `dist/`.

## Deploy with GitHub and Vercel

Import this repository into Vercel. Framework: Other. Build command: `npm run build`. Output directory: `dist`. The repository includes these settings in `vercel.json`. No environment variables are required. GitHub source may stay private while the deployment is public.

## Learning features

- Five chapters, search, chapter filters, a linked system map, and direct lesson URLs using URL hashes.
- Real SVG animations driven by an elapsed-time timeline; pause, replay, manual steps, a global reduced-motion option, and operating-system reduced-motion support. The Three.js lesson demonstrates projected geometry with SVG; the course has no Three.js dependency.
- Two independently checked questions per lesson with feedback, explanations, retries, and lesson reset. Mastery requires both correct.
- One application scenario per concept in the final exam. All 26 answers are required for submission; results include a score, correct answers, explanations, and lesson links. Target: 80%.
- Progress, quiz answers, and exam state persist in localStorage. Persistence is per browser/device and may be cleared by private browsing or browser settings. No cross-device synchronization. Storage failure leaves the course usable with an explicit status message.
- Responsive layouts, keyboard controls, semantic forms, visible focus, accessible diagram labels, and a global reset confirmation.

## Scope

This is an educational course, not a functioning ship-maintenance assistant. It never uploads manuals or connects to a local model. Examples and pseudocode explain a potential architecture; real equipment instructions must be checked against the correct original manual and revision.

## Maintain

`course.js` contains all teaching and question data with primary-documentation links. `diagrams.js` implements concept diagrams; `app.js` implements navigation and interactions; `state.js` owns persistence/scoring; `style.css` provides responsive design. Dependency-free GitHub Actions runs tests and builds every push and pull request.
