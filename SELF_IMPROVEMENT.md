# Self-Improvement Log

This file stores durable project practices. Update it after each completed run when there is a useful lesson, verification result, or process improvement. Keep entries concise, factual, and free of secrets.

## Required Verification

- Before declaring frontend work complete, start the app with `npm run dev` and request the local page to confirm it serves successfully.
- Also run `npm run typecheck` and `npm run build` when dependencies are available.
- Record the runtime smoke-test result in the current run entry. Never rely only on static review or a production build.

## Baseline

- The project is currently an OpenCode configuration scaffold; application source files may not exist yet.
- The intended workflow is planning, frontend implementation, designer acceptance, then direct verification; the reviewer subagent is disabled by project configuration.
- The visual baseline is a responsive black-and-white Tailwind interface with light and dark modes.

## Run Entries

### 2026-12-14 - Modern UI redesign ("grounded" intro)

- Replaced the field-notes page with `components/portfolio-page.tsx`: true black/white tokens with the existing gold reused as a functional highlighter (citations, current role, selection), self-hosted Schibsted Grotesk via `next/font/local` (OFL licence in `app/fonts/`), and sticky left-column section titles on a 12-column grid.
- The hero intro is written like a grounded RAG answer: numbered citations link each claim to evidence (`#experience`, `#job-kickstart-ai`, `#tools`); hovering/focusing a citation or its source highlights both ends via CSS `:has()`, and `:target` marks the cited role. No client JS was added.
- Replaced the marquee with a static, grouped tool list (`components/tools-list.tsx`, server component) so every tool is visible without motion; icons sit on light tiles because several logos (Next.js, MCP, Kafka, Jenkins) are invisible on black.
- Removed ~300 lines of unused CSS from earlier routes (`.site-shell`, `.hero-section`, `.timeline-row`, marquee and carousel rules) and the unused `field-notes-page.tsx` / `skills-carousel.tsx`.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed; `npm run dev` served `/` with HTTP 200. Headless Chrome screenshots (Playwright) were taken at 1440, 820 and 390px in light and dark: no horizontal overflow, no console errors, no broken images; citation hover, source hover, keyboard focus and citation-jump `:target` states were checked visually.

### 2026-09-14 - Dark theme default

- Made dark mode the default when no valid theme preference is stored; explicit `light`/`dark` localStorage values still win and the toggle state stays synchronized from first render.
- Designer acceptance also corrected accent hover contrast through the existing theme tokens.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. A fresh `npm run dev -- -p 3099` request to `/` returned HTTP 200. Screenshot tooling remains unavailable.

### 2026-09-14 - Make field notes the main page

- Promoted the shared Field notes UI to `/`, removed the `/field-notes` route wrapper, and hid the previous homepage design from the supported routes.
- Set the root title to `Shahryar Aboutorabi | Fullstack AI Engineer` and kept canonical/Open Graph/Twitter metadata aligned with `/`.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. A fresh `npm run dev -- -p 3099` smoke test returned HTTP 200 for `/` with the corrected title and HTTP 404 for `/field-notes`. Screenshot tooling remains unavailable.

### 2026-09-14 - Remove field notes 3D visual

- Removed the Three.js OrbVisual from `/field-notes` after the background treatment did not fit the requested direction; cleaned its unused component, imports, and scoped styles.
- Preserved the field-notes hero, tools section, typography, responsive layout, and homepage behavior.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. The existing dev server returned HTTP 200 for `/` and `/field-notes`; a fresh server was blocked by the existing Next process. Screenshot tooling remains unavailable.

### 2026-09-14 - Field notes tools and background visual

- Integrated the shared `SkillsCarousel` into `/field-notes` with a navigable Tools section, field-notes-scoped styling, grayscale idle icons, and color restoration on hover/focus.
- Moved the Three.js orb behind the field-notes hero copy as a decorative background layer and scaled section titles to match the homepage toolkit hierarchy.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. The existing dev server returned HTTP 200 for `/` and `/field-notes`; a fresh server was blocked by the existing Next process. Screenshot tooling remains unavailable.

### 2026-09-14 - Remove alternate `/new` route

- Deleted `app/new/page.tsx` and removed its unused `.neo-*` styles; the main homepage and `/field-notes` remain the supported UI routes.
- Preserved the homepage toolkit behavior: icons are grayscale by default and restore their source color on hover/focus, while the viewport spacing remains scoped to `.site-shell`.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. The existing dev server returned HTTP 200 for `/` and `/field-notes`, and HTTP 404 for `/new`; a fresh server was blocked by the existing Next process. Screenshot tooling remains unavailable.

### 2026-09-14 - Homepage initial viewport follow-up

- The first spacing reduction was not perceptible enough, so tightened only the homepage mobile hero and toolkit flow: reduced hero padding/margins and toolkit top/heading/list spacing at 800px and 500px breakpoints.
- Designer acceptance passed without corrective edits; the hero remains readable and all changes stay scoped to `.site-shell`.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. A fresh dev server remained blocked by the existing Next process; the existing server returned HTTP 200 for `/`, `/new`, and `/field-notes`. Screenshot tooling remains unavailable.

### 2026-09-14 - Initial viewport spacing adjustment

- Moved the homepage toolkit/capability content upward on smaller screens by reducing only the `.site-shell` hero bottom padding and toolkit heading-to-list spacing; `/new` and `/field-notes` remain isolated.
- Designer acceptance passed with no corrective edits. Screenshot tooling remains unavailable, so exact pixel-level viewport rendering remains a gap.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. `npm run lint` remains unavailable because Next 16 treats `next lint` as an invalid directory command. A fresh dev server was blocked by the existing Next process; the existing server returned HTTP 200 for `/`, `/new`, and `/field-notes` via Python HTTP smoke test.

### 2026-09-14 - Homepage capability viewport acceptance

- Rechecked the homepage spacing adjustment for the categorized capability list. Removed the heading's extra top margin, reduced the mobile hero bottom padding and toolkit heading-to-list gap, and kept the capability rules scoped to `.site-shell` so `/new` and `/field-notes` remain isolated.
- Confirmed readable responsive type, theme-token contrast, existing global focus states, and normal-flow card content by source inspection. No browser screenshot tooling is available, so pixel-level viewport/theme rendering remains a gap.
- Verification: `npm run typecheck`, `npm run build`, and `git diff --check` passed. A fresh dev server was blocked by the existing Next process lock; the existing server returned HTTP 200 for `/`, `/new`, and `/field-notes`.

### 2026-09-14 - Homepage capabilities acceptance

- Rechecked the copied `/field-notes#capabilities` categories on `/`, their relationship to the toolkit rails, mobile stacking, theme tokens, semantics, and focus behavior. Renamed the homepage section to `Capabilities & toolkit` and clarified its kicker/heading; scoped capability CSS remains isolated from `/new` and `/field-notes`.
- Verification: typecheck, production build, and a fresh development-server HTTP smoke test are required for this run; browser screenshot tooling remains unavailable, so exact pixel-level viewport/theme rendering remains a gap.

### 2026-09-14 - Field notes Three.js acceptance

- Accepted the minimal `/field-notes` rewrite after reviewing the responsive hierarchy, content parity, theme tokens, focus states, reduced-motion behavior, dynamic Three.js loading, observer/listener cleanup, and mobile stacking. Added a restrained CSS orb fallback for WebGL/import failure and closed the async unmount cleanup race in `OrbVisual`.
- Verification: `npm run typecheck` and `npm run build` passed. The existing development server on port 3096 returned HTTP 200 for `/field-notes`; a fresh server could not start because Next's project lock was held by that process. `npm run lint` remains unavailable because Next 16 treats `next lint` as an invalid directory command. Browser screenshot tooling was unavailable, so pixel-level viewport/theme rendering remains a gap.

### 2026-09-13 - Reviewer subagent disabled

- Disabled `.opencode/agents/reviewer.md` and updated project workflow guidance so UI changes use the frontend implementation plus designer acceptance and direct verification only.
- Validation: `opencode.json` parsed successfully as JSON. Restart OpenCode after configuration changes so the disabled-agent state is loaded.

### 2026-09-13 - /new design acceptance follow-up

- Rechecked the alternate sharp-color page for hierarchy, responsive stacking, theme tokens, focus states, reduced motion, content parity, and the intentionally portrait-free composition. Corrected the core-tool stat to match the actual 25 skills and added safe wrapping for oversized headings and contact links at narrow widths.
- Verification: `npm run typecheck`, `npm run build`, and an HTTP 200 request to `/new` on the existing local dev server passed. A second dev server could not start because the project already had a Next process on port 3000; browser screenshot tooling was unavailable, so pixel-level viewport/theme rendering remains a gap.

### 2026-09-13 - Alternate page contrast follow-up

- Rechecked the separate `/new` route after reviewer feedback and corrected dark-mode highlight/hover contrast, ticker pause semantics and duplicate announcements, and route-specific canonical metadata without changing the original `/` page.
- Verification: `npm run typecheck`, `npm run build`, and the existing fresh dev-server smoke test returned HTTP 200 for `/` and `/new`. Browser screenshot tooling remains unavailable, so exact pixel-level viewport/theme rendering is still a gap.

### 2026-09-13 - /new structure acceptance

- Confirmed `app/page.tsx` is byte-for-byte unchanged from `HEAD`; `/` keeps the original homepage while `/new` renders the scoped sharp-color direction.
- Kept the new page content-aligned with the shared portfolio data and corrected its mobile navigation so all four section links remain reachable in a horizontally scrollable header instead of hiding Path and Contact.
- Verification: `npm run typecheck`, `npm run build`, and a fresh `npm run dev -- -p 3099` smoke test returned HTTP 200 for both `/` and `/new`. Browser screenshot tooling was unavailable, so pixel-level viewport and theme rendering remains a verification gap.

### 2026-09-13 - Sharp-color redesign acceptance

- Accepted the current editorial redesign after inspecting `app/page.tsx`, `app/globals.css`, theme behavior, skills rails, timeline, contact links, and responsive rules. Added the legacy portrait back to the hero as a bounded, normal-flow figure with an accessible alt description and caption; this restores the source material without introducing image/text overlap.
- Verification: `npm run typecheck`, `npm run build`, and a fresh `npm run dev -- -p 3099` smoke test passed; `/` and the resume URL both returned HTTP 200. Browser screenshot tooling was unavailable, so pixel-level mobile/desktop and light/dark rendering remains a visual verification gap.

### 2026-09-13 - External web skills registered

- Updated `SKILS.md` to document the globally available `vercel-react-best-practices` and `web-design-guidelines` skills alongside the project-local portfolio skill.
- Practice: use React/Next.js performance guidance for implementation reviews and Web Interface Guidelines for accessibility and responsive UX audits; keep skill selection task-specific.

### 2026-09-13 - SEO metadata and theme-storage acceptance

- Reinspected final metadata, canonical/Open Graph/Twitter output, asset URLs, and pre-paint theme initialization without changing application UI code.
- Confirmed localStorage reads/writes are guarded, invalid stored values fall back safely, and the existing port-3000 page returned HTTP 200 with accurate metadata. Typecheck and build passed; lint remains unavailable because Next 16 treats `next lint` as an invalid directory command. Browser screenshot tooling was not available, so exact pixel-level light/dark regression confirmation remains a gap.

### 2026-09-12 - Hero role line scale-up

- Increased only the hero `Fullstack AI Engineer Amsterdam, Netherlands` eyebrow to `.75rem` with a proportional `.5rem` status dot; the main title and all other eyebrow styles remain unchanged.
- Designer acceptance passed and reviewer found no blocking or corrective findings. The line remains naturally wrapping, theme-safe, and accessible.
- Verification: `npm run typecheck`, `npm run build`, and the existing port-3000 runtime smoke test passed with HTTP 200. No new dev server was started. Browser screenshot tooling remains unavailable, so exact pixel-level wrapping is still a visual verification gap.

### 2026-09-12 - Text-link and AI wording acceptance recheck

- Rechecked the editorial `Explore profile` and `Download resume` links for hierarchy, discoverability, wrapping, hover/focus states, and theme tokens. Increased their touch height and rule weight slightly while preserving the restrained text-link treatment.
- Reduced hero highlight density by leaving `robust digital products` unhighlighted; `AI-enabled experiences` and the concrete `production-ready AI products` claim remain emphasized, with workflow actions styled separately.
- Verification: `npm run typecheck` and `npm run build` passed. The existing development server on port 3000 returned HTTP 200 and served the updated copy. A second server on port 3077 was blocked by Next's existing single-process lock. Browser screenshot tooling (Playwright/Puppeteer) is unavailable, so pixel-level narrow/wide and light/dark rendering remains a visual verification gap.

### 2026-09-12 - Hero supporting type refinement

- Replaced the hero capability rows with one concise paragraph using semantic highlighted keywords and changed the profile heading to `10+ years`.
- Reduced only the hero supporting typography by roughly 10–15% while preserving the main `h1`, mobile wrapping, theme tokens, focus states, and unrelated section sizes.
- Designer acceptance passed; reviewer found no blocking issues. Browser screenshot tooling remains unavailable, so pixel-level viewport and theme rendering is still a visual verification gap.
- Verification: `npm run typecheck`, `npm run build`, and a fresh `npm run dev` smoke test passed; the local page returned HTTP 200.

### 2026-09-12 - Hero typography acceptance recheck

- Designer acceptance: the main `h1` remains unchanged; the hero eyebrow (`.56rem`), lead (`clamp(.97rem, 1.58vw, 1.36rem)`), and buttons (`.62rem` with compact padding) are modest, readable, and retain safe wrapping at the mobile breakpoint. Accent/muted highlights and button states use the existing light/dark theme tokens.
- Reviewer inspection: focus rings are visible on links/buttons, hover states remain purposeful, and the lead's italic action phrases remain wrap-safe; no corrective edit was necessary.
- Verification: `npm run typecheck` and `npm run build` passed. The existing development server on port 3000 returned HTTP 200 (49,285 bytes). A second dev server was blocked by Next 16's single-process lock. Browser screenshots were unavailable, so pixel-level mobile/desktop and theme rendering remains a visual verification gap.

### 2026-09-12 - Hero supporting text scale-down

- Reduced the hero eyebrow, intro paragraph, and action buttons by about 10–15% while preserving the main `h1` size, its clamp, and unrelated sections.
- Eyebrow text `0.64rem` → `0.56rem` and status dot `0.45rem` → `0.4rem`, scoped with `.hero-section .eyebrow` / `.hero-section .eyebrow-dot` because the base `.eyebrow` class is shared by every section; section eyebrows keep `0.64rem`.
- Hero lead clamp `1.1rem/1.8vw/1.55rem` → `0.97rem/1.58vw/1.36rem` (line-height stays `1.6`); buttons `0.7rem` font, `0.95/1.15rem` padding, `1.2rem` gap → `0.62rem`, `0.84/1rem`, `1.05rem`.
- Focus states, hover transforms, theme tokens, mobile wrapping, and margins/spacing were untouched.
- Verification: `npm run typecheck` and `npm run build` passed. The second dev server was blocked by the Next 16 single-process lock, so the active server on port 3000 was used; it returned HTTP 200 (49,285 bytes) and its served CSS contained the new `.hero-section .eyebrow`, `.hero-lead clamp`, and `.button` values with no stale `1.55rem`/`1.8vw` hero values. Browser screenshots remain unavailable.

### 2026-09-12 - Hero intro acceptance

- Reviewed the single-paragraph hero intro, `10+ years` profile heading, responsive typography, theme tokens, and highlighted keyword density.
- Reduced the intro from a dense sequence of highlighted fragments to seven purposeful highlights and widened its readable measure slightly; preserved the requested AI, RAG, and agentic positioning.
- Verification: `npm run typecheck` and `npm run build` passed. A fresh dev server on port 3099 returned HTTP 200. Browser screenshot tooling was unavailable, so pixel-level viewport and contrast confirmation remains a visual verification gap.

### 2026-09-12 - Final hero capability re-inspection

- Re-inspected the hero capability index, theme tokens, responsive rules, h1 wrapping, image flow, and corrected `25` core-tools stat.
- Removed the remaining visible decorative slash from the eyebrow so the role/location line stays quiet and readable.
- Verification: `npm run typecheck` and `npm run build` passed; the existing Next dev server on port 3000 returned HTTP 200 and rendered the updated hero markup. Screenshot tooling was unavailable, so pixel-level viewport confirmation remains a risk.

### 2026-09-12 - Hero capability visual acceptance

- Accepted the numbered capability index hierarchy, ruled editorial treatment, accent/muted contrast tokens, action-verb emphasis, and mobile two-tier row layout by source inspection.
- Corrected the hero title's narrow-width failure: the previous `min(8rem, 8.6cqi)` imposed a 128px minimum and could overflow into adjacent content; it now uses a readable clamp and wraps below 1000px, with a smaller mobile scale.
- Verification: `npm run typecheck` and `npm run build` passed. Starting a second dev server was blocked by the existing project lock; the active server on port 3000 returned HTTP 200 and served the updated hero markup. Browser screenshot tooling was unavailable, so pixel-level viewport confirmation remains a risk.

### 2026-09-12 - Hero capability index redesign

- Replaced the hero lead + three-card capability map with an editorial numbered index: a semantic `<ol>` where each capability is a hairline-ruled row with an accent CSS counter number, display-font title, and muted description.
- Numbers are generated with `counter-increment`/`decimal-leading-zero` rather than hard-coded text, so the list stays correct if items are reordered.
- Rows use the three-column ledger layout on desktop (number | title | description) and collapse to a two-tier stack under 800px; the agentic `em` action-verb styling is preserved.
- Verification: `npm run typecheck` and `npm run build` passed; the active dev server on port 3000 returned HTTP 200 with 50,450 bytes and the compiled CSS confirmed the new `hero-capability` rules with zero stale `capability-map`/`capability-item` selectors.

### 2026-09-11

- Established schema-backed OpenCode configuration and project-local agent/skill locations.
- Added explicit responsibilities for planning, frontend implementation, and review.
- Verification: configuration files were inspected for valid OpenCode frontmatter and JSON structure; no application test scripts exist yet.
- Practice: keep model selection in agent frontmatter, keep reusable project guidance in `AGENTS.md` and `INSTRUCTION.md`, and keep UI-specific guidance in the local skill.

### 2026-09-11 - Portfolio rebuild

- Used `shahryar.site-master` as the content and asset source without editing the legacy directory.
- Added a new data-driven Next.js/Tailwind portfolio with responsive sections, light/dark mode, project imagery, experience history, contact details, and resume download.
- Review improvements: initialize theme before paint, preserve portrait project artwork, expose mobile navigation, and mark Persian project copy with `lang="fa"` and RTL direction.
- Verification limitation: dependency installation and build checks are blocked by the authenticated internal npm registry in this environment.

### 2026-09-11 - Design acceptance

- Added a Luna-powered `designer` subagent with permission to iteratively correct the new UI after frontend implementation.
- Practice: require implementation, design acceptance, and code review as separate gates; do not report completion while known requirements remain unresolved.

### 2026-09-12 - Design acceptance

- Removed stale featured-product copy and unused project data after project cards were intentionally excluded from the new portfolio.
- Verification: typecheck and production build run after the acceptance fixes.
- Runtime smoke test: `npm run dev` started the app on port 3001 because port 3000 was already occupied; `curl -I http://localhost:3001/` returned HTTP 200 and the page served 32,363 bytes.

### 2026-09-12 - Modern design iteration

- Reworked the interface toward a modern editorial direction with asymmetry, oversized typography, ruled sections, numbered navigation, local fonts, and tactile interaction states.
- Kept the black-and-white system, dark mode, responsive layout, accessibility behavior, legacy factual data, and intentionally removed project cards.
- Verification: `npm run build` passed, `npm run typecheck` passed after the build completed, and `curl -I http://localhost:3012/` returned HTTP 200 from the development server.

### 2026-09-12 - Expressive color iteration

- Expanded the visual system beyond monochrome into an intentional apricot, coral, teal, and ink palette with dark-mode equivalents, atmospheric hero detail, layered portrait treatment, and richer interaction states.
- Kept the layout responsive, accessible, UI-only, and faithful to legacy facts; project cards remain intentionally excluded.
- Verification: `npm run build`, `npm run typecheck`, and `curl -I http://localhost:3014/` all passed; the runtime smoke test returned HTTP 200.

### 2026-09-12 - Experience and AI update

- Updated the experience statement from 9+ to 10+ years based on the April 2016 start date and current 2026 date.
- Added AI-enabled product work, agentic system design, AI systems, agentic systems, LangGraph, CrewAI, LangChain, and Deep Agents to the visible profile and toolkit.

### 2026-09-12 - Typography and image collision fix

- Added a required designer check for readable typography and image/text collision prevention across representative viewport sizes.
- Replaced the difficult title treatment with an Avenir Next, Segoe UI, Helvetica, and Arial display stack, improved heading line-height, and moved portrait labels/captions into normal document flow with explicit image boundaries.
- Verification: `npm run build`, `npm run typecheck`, and a fresh runtime smoke test on port 3023 passed with HTTP 200. Browser screenshot tooling was unavailable, so pixel-level visual confirmation remains a follow-up risk.

### 2026-09-12 - Next.js upgrade

- Upgraded Next.js from 14.2.15 to 16.2.10 using the configured internal npm registry.
- Next 16 updated `tsconfig.json` to use the automatic React JSX runtime and generated type paths.
- A clean `.next` directory was required after the first migration build encountered stale generated page artifacts.
- Verification: clean `npm run build`, `npm run typecheck`, and a fresh dev-server smoke test on port 3025 returned HTTP 200.

### 2026-09-12 - Current role and location

- Updated current positioning to `AI & Fullstack Engineer` and current location to Amsterdam, Netherlands across the hero, profile, stats, and metadata.
- Historical experience locations remain unchanged because they describe previous roles.
- Verification: Next.js 16.2.10 build and typecheck passed; the active Next dev server on port 3000 returned HTTP 200. A second server was not started because Next detected the existing project process.

### 2026-09-12 - Fullstack AI positioning

- Changed the current role label to `Fullstack AI Engineer` across the hero, portrait caption, profile copy, and metadata.
- Expanded the AI detail to describe the last 3-4 years of work with RAG systems grounded in source documents, document summarization and information extraction products, and agentic products that coordinate tools and workflows.
- Added RAG systems and AI agents to the toolkit; the visible toolkit count is now 27.
- Verification: Next.js 16.2.10 build and typecheck passed; the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Hero clearance adjustment

- Reduced the desktop portrait column to 27% with a 300px maximum and reduced the desktop title scale so the single-line name has guaranteed separation from the image.
- Kept the larger portrait treatment for mobile layouts where the hero stacks vertically.
- Verification: `npm run build`, `npm run typecheck`, and the active dev-server smoke test on port 3000 returned HTTP 200.

### 2026-09-12 - Automatic icon marquee

- Replaced the grouped controls-based slider with an automatic modern marquee that shows only each tool's icon and title.
- The marquee pauses on hover and keyboard focus and pauses for reduced-motion users; AI capabilities use compact labeled marks where no legacy icon exists.
- Verification: `npm run build` and `npm run typecheck` passed; the active fresh dev server on port 3041 returned HTTP 200.

### 2026-09-12 - Icon-only tools rail

- Removed the remaining card treatment from the automatic tools marquee so it now presents only icons and titles on the page surface.
- Added bespoke inline SVG symbols for AI systems, agentic systems, RAG, AI agents, LangGraph, CrewAI, LangChain, and Deep Agents where legacy image assets do not exist.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Bicep icon source

- Added the Azure Bicep SVG from Dashboard Icons and mapped it into the infrastructure slider.

### 2026-09-12 - MCP icon source

- Added the Model Context Protocol icon from the Simple Icons source for the AI tools slider.

### 2026-09-12 - AI row cleanup acceptance

- Removed AI systems, Agentic systems, RAG systems, and AI agents from the visible AI tools row as requested; retained the detailed AI workflow explanation in the profile.
- Designer accepted the three-row toolkit layout and reviewer found no functional findings after independently checking the final data and rendering logic.
- Verification: build, typecheck, and runtime HTTP 200 passed. Lint remains unavailable because `next lint` is unsupported by Next.js 16; browser screenshot testing is unavailable.

### 2026-09-12 - Remove decorative identity copy

- Removed `SA/26`, the independent-practice note, hero index, build stamp, and portfolio footnote so the page contains only useful personal and professional content.
- Simplified the header and hero grid after removing those decorative elements.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Experience timeline redesign

- Redesigned the experience section as a semantic ordered timeline with numbered markers, a connecting spine, current-role emphasis, clearer role/company hierarchy, and labeled location/domain metadata.
- Preserved all eight historical entries and added responsive mobile stacking, hover/focus states, dark-mode-safe colors, and reduced-motion compatibility.
- Verification: `npm run build`, `npm run typecheck`, and the experience dev server smoke test on port 3057 returned HTTP 200.

### 2026-09-12 - Development command

- Added a `Makefile` with `make run`; it checks port 3000 by default, stops any listening process, and starts Next.js on that port.
- The port can be overridden with `make run PORT=3001`.

### 2026-09-12 - Toolkit cleanup

- Removed Sass, Webpack, Swagger, and Git from the visible toolkit as requested; the displayed count is now 28.

### 2026-09-12 - Slider duplication rule

- Prevented short capability rows from duplicating items or animating unnecessarily.
- Rows with fewer than 10 items now show each item once in a manually scrollable static rail; only longer rows use the duplicated automatic marquee loop.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Cloud infrastructure row

- Added a third automatic marquee row for cloud and infrastructure: Azure, AWS, Terraform, Bicep, Docker, Kubernetes, Jenkins, and Apache Kafka.
- Added Azure, AWS, and Terraform icon assets; Bicep uses the accessible inline fallback because no verified local brand asset was available.
- Restored the complete software skills list and updated the visible toolkit count to 32.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Two-row capability sliders

- Split the automatic marquee into two full-width rows: AI tools and agentic systems first, followed by software frameworks and infrastructure.
- The rows move independently in opposite directions while retaining the icon-only, title-only treatment and reduced-motion pause behavior.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Deep Agents official icon

- Added the official Deep Agents mark from the LangChain Deep Agents page to the icon marquee.
- Kept the official LangChain documentation marks for LangGraph and LangChain and vendored all assets locally.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Official LangChain icons

- Replaced the incorrect Simple Icons versions for LangGraph and LangChain with the official icon assets from `docs.langchain.com/images/brand/`.
- Vendored the verified PNGs locally and updated the carousel mappings so production does not depend on remote image requests.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Modern tools slider

- Replaced the horizontal scroll strip with a true grouped slider: animated track transitions, responsive card grids, progress indicators, and accessible previous/next controls.
- Preserved legacy framework icons and added consistent AI badges for capabilities without source icon assets.
- Verification: `npm run build`, `npm run typecheck`, and the active dev-server smoke test on port 3000 returned HTTP 200.

### 2026-09-12 - Icon toolkit carousel

- Removed the profile portrait from the hero and replaced the static tool list with an icon carousel directly below the hero.
- Used legacy technology icons for the fullstack stack and consistent AI badges for AI capabilities without legacy image assets; added keyboard-focusable previous/next controls and horizontal scrolling.
- Verification: `npm run build`, `npm run typecheck`, and the active dev-server smoke test on port 3000 returned HTTP 200.

### 2026-09-12 - Hero overlap correction

- Diagnosed the remaining collision as the unbreakable `Aboutorabi` title overflowing its 801-1000px grid column into the portrait column.
- Added safe title wrapping, reduced typography at the intermediate breakpoint, and removed the oversized title offset there so text cannot cross the image boundary.
- Verification: `npm run build`, `npm run typecheck`, and a fresh runtime smoke test on port 3024 passed with HTTP 200.

### 2026-09-12 - Single-line name treatment

- Removed the forced block break between `Shahryar` and `Aboutorabi`; the name now flows as one responsive, non-wrapping title with smaller breakpoint sizing.
- Verification: `npm run build` and `npm run typecheck` passed.
- Verification: `npm run build` and `npm run typecheck` passed; a fresh development server on port 3015 returned HTTP 200. An older dev server returned 500 after `.next` was rebuilt, so future runtime tests should use a fresh process after builds.

### 2026-09-12 - Typography readability

- Replaced the difficult display treatment on major titles with a clearer Arial/Helvetica display stack, reduced weight, and less aggressive tracking.
- Verification: `npm run build`, `npm run typecheck`, and a fresh runtime smoke test on port 3016 passed with HTTP 200.

### 2026-09-12 - Editorial redesign

- Reworked the portfolio into an asymmetric editorial layout with a ruled timeline, numbered toolkit, portrait-led hero, and responsive mobile stacking while retaining the existing profile, contact, skills, experience, avatar, and resume content.
- Verification: `npm run typecheck` and `npm run build` passed. Ports 3000 and 3001 were occupied by existing processes, so the isolated runtime smoke test used port 3011 and returned HTTP 200.
- Practice: when validating a local app, use an isolated fallback port and distinguish an occupied-port response from the app under test.

### 2026-09-12 - Color direction redesign

- Replaced the monochrome editorial treatment with an intentional apricot, ink, teal, and cobalt-adjacent accent system plus a deliberate plum dark theme, while retaining the asymmetric layout and factual profile content.
- Corrected the toolkit stat from 19 to 20 to match the source skill list and preserved project-card exclusion.
- Verification: `npm run typecheck` passed, `npm run build` passed, and `curl -I http://localhost:3013/` returned HTTP 200 from the development server.

### 2026-09-12 - Typography and collision acceptance

- Replaced compressed heading metrics with a readable modern display stack and comfortable line-height/tracking; kept the expressive color system and all requested factual content.
- Moved portrait label and caption into explicit normal flow, constrained the image boundary, and isolated decorative layers so text cannot sit beneath the image across responsive breakpoints.
- Verification: `npm run typecheck` passed, `npm run build` passed, and a fresh `npm run dev` server on port 3021 returned HTTP 200 for `/`. Browser screenshot tooling was unavailable, so responsive visual acceptance used full CSS/layout inspection rather than rendered visual claims.

### 2026-09-12 - Structural hero collision fix

- Made the hero copy, portrait, and footnote explicit grid rows so the single-line name and portrait never share horizontal layout space; sized the name from its own container to avoid intermediate-width overflow.
- Verification: `npm run build` and `npm run typecheck` passed; a fresh development server on port 3030 returned HTTP 200 for `/` after replacing a stale project dev process.

### 2026-09-12 - Required multi-agent overlap review

- Designer replaced the fragile side-by-side hero with explicit grid rows: title, portrait, caption, and footnote no longer share horizontal layout space.
- Reviewer independently confirmed no blocking overlap findings and verified the single-line title, portrait flow, stacking contexts, Amsterdam role content, dark mode, and removed project cards.
- Verification: `npm run build`, `npm run typecheck`, and a fresh runtime smoke test on port 3032 returned HTTP 200. Pixel-level screenshot testing remains unavailable in this environment.

### 2026-09-12 - AI toolkit prominence

- Moved the toolkit section directly below the hero and renamed it `AI toolkit` so AI and agentic capabilities are immediately visible.
- Reordered skills to lead with AI systems, agentic systems, RAG systems, AI agents, LangGraph, CrewAI, LangChain, and Deep Agents before the supporting fullstack stack.
- Verification: `npm run build` and `npm run typecheck` passed; the active dev server on port 3000 returned HTTP 200 after the fallback port was already occupied.

### 2026-09-12 - Toolkit visibility and portrait scale

- Reduced the portrait maximum width from 520px to 360px on larger screens and 320px on smaller screens.
- Reduced hero vertical spacing and removed its full-viewport minimum height so the AI toolkit appears higher in the page while remaining the first section after the hero.
- Verification: `npm run build`, `npm run typecheck`, and the active dev-server smoke test on port 3000 returned HTTP 200.

### 2026-09-12 - Full-width toolkit carousel

- Diagnosed the carousel as an implicit child of the toolkit two-column grid, then moved it into a full-width section flow with stable equal-width groups, distinct AI capability marks, and clearer active controls.
- Preserved legacy technology icons, dark mode, reduced-motion behavior, and responsive two-card mobile groups without clipping or absolute positioning.
- Verification: `npm run build` and `npm run typecheck` passed; a fresh dev server on port 3041 returned HTTP 200 for `/` with 40,246 bytes. Browser screenshot tooling was unavailable, so responsive acceptance used CSS/layout inspection and runtime smoke testing.

### 2026-09-12 - Full-width original framework icons

- Made the AI toolkit rail span the full content width instead of inheriting the profile grid's narrow column.
- Added locally vendored Simple Icons SVGs for the official LangGraph, CrewAI, and LangChain marks; bespoke SVG symbols remain only for capabilities without a verified standalone logo.
- Verification: `npm run build`, `npm run typecheck`, and the active dev server on port 3000 returned HTTP 200.

### 2026-09-12 - Hero keyword styling acceptance

- Restored italic styling for workflow actions and removed `nowrap` so the hero intro can wrap safely at narrow mobile widths.
- Preserved the factual Fullstack AI positioning, technical keywords, three tool rows, and intentional omission of profile and project cards.
- Verification: `npm run build` and `npm run typecheck` passed; pixel-level browser verification remains unavailable.

### 2026-09-12 - Final designer acceptance

- Restored the missing Python toolkit entry and mapped its existing local icon so the four AI capabilities remain present and the displayed toolkit count matches 29.
- Acceptance: hero action keywords are italic and wrap-safe; AI and infrastructure rows are static scroll rails, while the 12-item software row uses the duplicated automatic marquee; light and dark primary contrast passes inspection.
- Verification: `npm run typecheck`, `npm run build`, and a request to the active port 3000 returned HTTP 200. A separate dev port was blocked by the existing project process; browser screenshots remain unavailable.

### 2026-09-12 - AI tools row acceptance

- Confirmed the AI tools row contains only MCP, LangGraph, CrewAI, LangChain, and Deep Agents; excluded AI systems, Agentic systems, RAG systems, and AI agents.
- Removed the extra GraphQL source entry so the toolkit data and displayed count both equal 25; preserved the profile narrative and three responsive rows.
- Verification: `npm run typecheck`, `npm run build`, and the active page request on port 3000 returned HTTP 200. Browser screenshot tooling remains unavailable, so visual acceptance is based on source/CSS inspection and runtime serving.

### 2026-09-12 - Hero intro clarity

- Replaced the cluttered inline-highlight paragraph with a concise lead and responsive capability map covering product design, frontend/backend engineering, RAG pipelines, document intelligence, model integrations, microservices, and agentic workflows.
- Designer acceptance: hierarchy, wrapping, theme tokens, accessibility labeling, and single-line name clearance passed source/CSS inspection; reviewer inspection found no blocking issues. Browser screenshots remain unavailable.
- Verification: `npm run typecheck`, `npm run build`, and the existing dev server request on port 3000 returned HTTP 200. A fresh port 3060 process was blocked by the existing healthy Next server.

### 2026-09-14 - Field notes design acceptance

- Accepted the separate field-notes OS direction: no portrait/avatar usage, a decorative canvas signal field plus scoped console motion, responsive bento/timeline behavior, theme-safe tokens, and reduced-motion handling all passed source inspection.
- Corrected mobile anchor clearance for the two-row sticky command bar and explicitly removed inherited social preview images from the route metadata.
- Verification: `npm run typecheck`, `npm run build`, and a fresh `npm run dev -- -p 3097` request to `/field-notes` returned HTTP 200. Browser screenshot tooling was unavailable, so pixel-level viewport/theme rendering remains a gap.
