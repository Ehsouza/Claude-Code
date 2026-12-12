# Open Source Agent Skills for Frontend Visual Design and UI Generation (as of 2026-12-11)

Method note: `gh api` and unauthenticated api.github.com were refused by this session's GitHub policy, so exact star counts could not be pulled from the API. Instead: (a) each repo was shallow-cloned from github.com to read SKILL.md files, licenses, and the date of the last commit on the default branch (`git log -1 --format=%cI`); (b) star and fork counts were read from the rendered github.com repo page through WebFetch on 2026-12-11. Those counts are rounded (for example "125.0k"). Several third-party hosts were not reachable from this session (dev.to, snyk.io, hn.svelte.dev, skills.sh, img.shields.io), so community evidence is thinner than it would otherwise be.

## Which repos/skills exist, and what does each do (URL, stars, last commit, license, agents, install)?

### Takeaway
The category is led by a small set of very popular repos. anthropics/skills (frontend-design, web-artifacts-builder, canvas-design, theme-factory, brand-guidelines, algorithmic-art) is the reference point. Around it sit three large third-party "anti-slop" skills: nextlevelbuilder/ui-ux-pro-max-skill (about 162k stars, a data-driven design-system generator), Leonxlnx/taste-skill (about 128k stars, opinionated website builder with browser gates), and pbakaus/impeccable (about 125k stars, which began as a fork of frontend-design and grew into a command suite plus a deterministic slop detector). Behind those come specialist skills: Vercel (web-design-guidelines audit, React View Transitions), shadcn's official skill, Emil Kowalski's motion skills, GreenSock GSAP, Remotion, Google Stitch, gstack design skills, and Dammyjay93/interface-design.

### Cited Findings

**Summary table (stars and forks read from GitHub pages on 2026-12-11; last commit from clone)**

| Repo | Stars / forks | Last commit (default branch) | License |
|---|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | 206.8k / 24.2k | 2026-12-04 | Apache-2.0 per skill (LICENSE.txt in each skill folder) |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 162.2k / 17.0k | 2026-12-10 | MIT |
| [garrytan/gstack](https://github.com/garrytan/gstack) (design-* skills are one part) | 143.4k / 21.3k | 2026-12-11 | MIT |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 128.0k / 8.7k | 2026-11-27 | MIT |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 125.0k / 7.6k | 2026-12-10 | Apache-2.0 |
| [emilkowalski/skill](https://github.com/emilkowalski/skill) | 64.5k / 3.9k | 2026-12-10 | MIT |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 35.8k / 3.1k | 2026-11-20 | MIT (README) |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 19.8k / 1.3k | 2026-04-21 (no commits for about 8 months) | MIT |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 17.7k / 1.8k | 2026-12-10 | Apache-2.0 |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | 9.1k / 1.0k | 2026-12-07 | No LICENSE file found in the clone |
| [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | 6.1k / 399 | 2026-06-20 (no commits for about 6 months) | MIT |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) `skills/shadcn` | not fetched (main shadcn/ui repo) | 2026-12-08 | MIT |
| [microsoft/skills](https://github.com/microsoft/skills) frontend-design-review, frontend-ui-dark-ts | not fetched | 2026-12-08 | MIT |
| [MiniMax-AI/skills](https://github.com/MiniMax-AI/skills) frontend-dev | not fetched | 2026-11-10 | MIT |

Sources: GitHub repo pages fetched 2026-12-11 for stars ([anthropics](https://github.com/anthropics/skills), [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [gstack](https://github.com/garrytan/gstack), [taste-skill](https://github.com/Leonxlnx/taste-skill), [impeccable](https://github.com/pbakaus/impeccable), [emil](https://github.com/emilkowalski/skill), [vercel](https://github.com/vercel-labs/agent-skills), [gsap](https://github.com/greensock/gsap-skills), [stitch](https://github.com/google-labs-code/stitch-skills), [remotion](https://github.com/remotion-dev/skills), [interface-design](https://github.com/Dammyjay93/interface-design)). Last-commit dates and licenses come from the cloned repos.

**Anthropic official skills ([anthropics/skills](https://github.com/anthropics/skills/tree/main/skills))**
- **frontend-design** ([link](https://github.com/anthropics/skills/tree/main/skills/frontend-design)). A single SKILL.md of about 71 lines with no scripts. The persona is "the design lead at a design studio known for giving every client a distinct visual identity." It tells the agent to ground the design in the subject matter and to avoid default typographic tells (single-word accent in headlines, all-caps labels, unnecessary eyebrows, 01/02/03 markers on content that is not a sequence). It names five "AI-generated design" clusters with hex codes: a cream #F4F1EA background with a terracotta #D97757 accent, which the skill notes is Anthropic's own accent; near-black with acid green; broadsheet hairlines; the SaaS card kit with rgba(0,0,0,.1) shadows; and template chrome such as tracked-out eyebrows, middle-dot meta strings, and arrows on CTAs. It prescribes a two-pass process (a token plan of 4–6 hex colors, type roles, and an ASCII wireframe, reviewed against the brief before coding), "spend your boldness in one place," a quality floor (responsive, focus states, reduced motion), screenshot self-critique, and UX-writing rules — [SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- frontend-design commit history: Dec 1 and Dec 4, 2025 (move and update), then rewrites on Jun 9, 2026 (#1293) and Sep 3, 2026 ("Update frontend-design skill to avoid generic design defaults", #1713) — [commit history](https://github.com/anthropics/skills/commits/main/skills/frontend-design)
- Origin: Anthropic's blog post "Improving frontend design through Skills" (Nov 12, 2025). Its argument is that without guidance models sample from the "distributional" center of web data (Inter, white with purple gradients, minimal animation), and that a skill supplies design guidance on demand without a permanent context cost — [Claude blog](https://claude.com/blog/improving-frontend-design-through-skills) (summary via search; the full English text could not be confirmed)
- **web-artifacts-builder** ([link](https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder)). Scripts `init-artifact.sh` (React 18, TypeScript, Vite, Tailwind 3.4.1, 40+ preinstalled shadcn/ui components from a bundled `shadcn-components.tar.gz`) and `bundle-artifact.sh` (Parcel, producing one HTML file for claude.ai artifacts). Its only style guidance is one line: "avoid excessive centered layouts, purple gradients, uniform rounded corners, and Inter font" — [SKILL.md](https://github.com/anthropics/skills/blob/main/skills/web-artifacts-builder/SKILL.md)
- **canvas-design** ([link](https://github.com/anthropics/skills/tree/main/skills/canvas-design)). Produces PNG and PDF posters or art from a "design philosophy" the agent writes first. It bundles a folder of OFL fonts (IBM Plex Serif, JetBrains Mono, Bricolage Grotesque, Gloock, Lora, Work Sans, and others) — repo clone
- **theme-factory** ([link](https://github.com/anthropics/skills/tree/main/skills/theme-factory)). Ten preset themes as markdown color and font specs (ocean-depths, midnight-galaxy, arctic-frost, and others) plus a `theme-showcase.pdf`. Applies to slides, docs, and HTML, or generates a new theme on the fly — repo clone
- **brand-guidelines** ([link](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines)). Applies Anthropic's own brand colors and type. It is useful mainly as a template for writing your own brand skill — repo clone
- **algorithmic-art** ([link](https://github.com/anthropics/skills/tree/main/skills/algorithmic-art)). p5.js generative art with seeded randomness, using `viewer.html` and `generator_template.js` templates — repo clone
- Install: Claude Code plugin marketplace from the anthropics/skills repo; built into Claude.ai and the API. Other agents pick it up through `npx skills add` and directory listings such as [officialskills.sh in VoltAgent's list](https://github.com/VoltAgent/awesome-agent-skills)

**nextlevelbuilder/ui-ux-pro-max-skill (UI UX Pro Max, v2.15.0)**
- A "design intelligence" skill backed by searchable CSV databases and Python scripts. skill.json describes it as "80 UI styles, 194 color palettes, 74 font pairings, 141 UX guidelines, and 25 chart types across 22 tech stacks." Data files in `src/ui-ux-pro-max/data`: styles.csv, colors.csv, typography.csv, google-fonts.csv (about 1,934 rows), ux-guidelines.csv, ui-reasoning.csv (194 rules), landing.csv, products.csv, charts.csv, icons.csv, motion.csv, react-performance.csv, and per-stack CSVs (react, nextjs, shadcn, vue, svelte, astro, flutter, swiftui, jetpack-compose, react-native, threejs, wpf, and others). Scripts: `search.py`, `design_system.py`, `core.py`, `preview.py` — [repo](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- The v2.0 flagship is the "Design System Generator." Given a product description it outputs a recommended pattern (for example "Hero-Centric + Social Proof"), a style, a palette with hex codes, a font pairing, effects, and a pre-delivery checklist — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.md)
- The repo also ships companion skills: banner-design, brand, design, design-system, slides, ui-styling — repo `.claude/skills`
- Install: `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill` (Claude Code marketplace), `gh skill install ...`, or `npm i -g ui-ux-pro-max-cli` followed by `uipro init --ai <agent>`. The README lists about 25 agents: Claude Code, Cursor, Windsurf, Antigravity, Copilot, Kiro, Codex, Qoder, Roo, Gemini CLI, Trae, OpenCode, Continue, CodeBuddy, Droid, KiloCode, Warp, Augment, Kimi, Amazon Q, OpenClaw, and others. It requires Python 3. The README warns that older `uipro-cli` npm releases are stale — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.md)

**pbakaus/impeccable**
- "Impeccable started from Anthropic's frontend-design skill" (README, license section). It is now a suite of 24 commands under `/impeccable`. Steer: bolder, quieter, distill, colorize, typeset, layout, and others. Review: `critique` (scored against usability heuristics) and `audit` (a11y, performance, theming, responsive, ranked P0–P3). Finish: polish, harden, clarify, adapt, optimize. Live: `live` (pick an element in the browser and hot-swap variants) and `generate`. Setup: shape, init (writes PRODUCT.md), document (writes DESIGN.md), extract — [README](https://github.com/pbakaus/impeccable)
- A "slop detector" with 62 deterministic rules ("No LLM, no API key") runs as an agent hook on every edited UI file, or from the CLI and CI. The README's before/after uses the same model and brief and shows the default "cream page, thin serif, italic accent, pill buttons" as the without-skill result — [README](https://github.com/pbakaus/impeccable)
- The README positions it as "strongest on interfaces that already exist," with new pages described as the "harder mode" — [README](https://github.com/pbakaus/impeccable)
- Install: `npx impeccable install`, then `/impeccable init` (`$impeccable` on Codex). Listed agents: Claude Code, Codex CLI, Copilot, Gemini CLI, OpenCode, Antigravity, Kiro, Trae, Cursor (cursor-plugin directory), VS Code extension, and others. The repo includes a Rust engine (crates/), a browser extension, and a VS Code extension — repo clone
- Third-party claim, promotional and unverified: Impeccable is now a company ("Renaissance Geek"), reportedly a16z-backed, with "160,000 installs through skills.sh" — [YouMind post](https://youmind.com/landing/x-viral-articles/impeccable-design-ai-renaissance)

**Leonxlnx/taste-skill (`design-taste-frontend`, "tasteskill 2.5.1, the anti-slop frontend skill")**
- Builds company and marketing sites "at the level of figma.com and x.ai": one design system, real photographs (licensed stand-ins), real brand icons, one hero entrance and one or two "dealt moments" per page, and shader or 3D effects only on tech, gaming, and software pages. A "checker and finish gate" enforces the rules in a real browser. References cover backgrounds, cards, copy tells, voice, layout, motion, photos, icons, effects, and perf. Node scripts: gate.mjs, consistency.mjs, copy-lint.mjs, photos.mjs, icons.mjs, perf.mjs, shoot.mjs — [SKILL.md](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md); repo clone
- Install: `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`, Claude Code and Codex plugins, or `./install.sh`. Requires Node 22+ and Chrome, Edge, or Chromium — [GitHub page](https://github.com/Leonxlnx/taste-skill)
- Google's Stitch repo also ships a `taste-design` skill in stitch-utilities, which shows how far the "taste" framing has spread — [stitch-skills](https://github.com/google-labs-code/stitch-skills)

**vercel-labs/agent-skills**
- **web-design-guidelines**: an audit skill, not a generator. It reviews files against Vercel's Web Interface Guidelines, which are bundled as `references/command.md` (191 lines, about 104 rules) and pinned to an upstream commit of [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) by SHA-256. Findings come out in terse `file:line` format — [SKILL.md](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)
- **react-view-transitions**: page and shared-element transitions with React's `<ViewTransition>`. **composition-patterns** and **react-best-practices** cover code quality and performance rather than visuals. Install: `npx skills add vercel-labs/agent-skills`. Vercel also runs the `skills` CLI and the skills.sh directory — [README](https://github.com/vercel-labs/agent-skills)

**shadcn official skill** ([shadcn-ui/ui/skills/shadcn](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn))
- Injects live project context (``!`npx shadcn@latest info --json` ``) into the prompt. Principles: use existing or registry components first, compose rather than reinvent, prefer variants, and use semantic tokens (`bg-primary`, never `bg-blue-500`). Hard rules: gap instead of space-*, `size-*`, no manual `dark:` overrides, `cn()`. Includes rules/, evals/, design-system.md, and mcp.md. A second skill, `migrate-radix-to-base`, also ships. MIT — repo clone
- Google's Stitch repo has its own separate `shadcn-ui` skill in stitch-build — [stitch-skills](https://github.com/google-labs-code/stitch-skills)

**Animation and motion**
- **emilkowalski/skill** (by the author of Sonner and Vaul). Twenty-two skills: animate, improve-animations (a read-only audit-then-plan workflow meant to hand work to cheaper models), review-animations, remove-animations, choreograph, gestures, animation-performance, fix-layout-shift, apple-design, learn-taste, pick-ui-library, emil-design-eng, animate-expo, and others. All are built on "Emil Kowalski's animation philosophy." Install: `npx skills@latest add emilkowalski/skills` or `/plugin install emil@emilkowalski` — repo clone and README
- **greensock/gsap-skills**: official skills for gsap-core, timeline, scrolltrigger, plugins, react, frameworks, performance, and utils, plus llms.txt. Install with `npx skills add https://github.com/greensock/gsap-skills` or as a Cursor remote rule. Notes GSAP is now 100% free after the Webflow acquisition — [README](https://github.com/greensock/gsap-skills)
- **remotion-dev/skills**: 14 skills (best-practices, create, render, captions, saas, maps, markup, studio, and others) for programmatic video in React — repo clone
- **gstack design-motion**: "animate UI in code, or loop an approved design as MP4/GIF" — [gstack](https://github.com/garrytan/gstack)

**Workflow and design-system skills**
- **garrytan/gstack design skills**: design-consultation (researches the space and proposes a full design system with font and color previews), design-shotgun (generates variants on a comparison board), design-html ("Pretext-native" production HTML/CSS), design-review ("designer's eye QA", with a `--build` mode), plan-design-review (scores each dimension 0–10 with AI-slop detection), design-taste (measures a URL or image into a "taste specimen" plus DESIGN.md), design-motion, ios-design-review — repo clone; [VoltAgent list](https://github.com/VoltAgent/awesome-agent-skills)
- **Dammyjay93/interface-design**: for apps, dashboards, and admin panels; the README says it is not for marketing sites. It persists design decisions (spacing grid, depth strategy, component sizes) to `.interface-design/system.md` and reloads them each session to prevent drift. It can produce direction boards when an image-generation tool is available. Install: `npx skills add https://github.com/dammyjay93/interface-design --skill interface-design` — [README](https://github.com/Dammyjay93/interface-design)
- **google-labs-code/stitch-skills**: three plugins. stitch-design: generate-design, manage-design-system, extract-design-md, code-to-design, upload-to-stitch. stitch-utilities: design-md, site-md, taste-design, enhance-prompt, stitch-loop. stitch-build: react-components, shadcn-ui, react-vite-dashboard, react-native, remotion. Most of these assume Google Stitch or its MCP is available — repo clone
- **microsoft/skills**: frontend-design-review ("review and create distinctive frontend interfaces") and frontend-ui-dark-ts (dark-themed React with Tailwind and animations) — [VoltAgent list](https://github.com/VoltAgent/awesome-agent-skills); repo clone
- **MiniMax-AI/skills frontend-dev**: "cinematic animations, AI-generated media via MiniMax API, and generative art." It depends on the MiniMax API — [VoltAgent list](https://github.com/VoltAgent/awesome-agent-skills)
- **Figma official skills** (figma-implement-design, figma-generate-design, figma-create-design-system-rules, and others; mirrored in openai/skills). They require the Figma MCP — [VoltAgent list](https://github.com/VoltAgent/awesome-agent-skills)
- **Directories**: [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) (actively maintained, last commit 2026-12-07) and [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) (last commit 2026-04-28, so stale)

### Inferences
- Three approaches have emerged: (1) prompt-only taste guidance (Anthropic frontend-design, Emil's skills); (2) data or retrieval approaches (ui-ux-pro-max's CSVs and search scripts); (3) enforcement and verification loops (Impeccable's deterministic detector and hooks, taste-skill's browser gate, gstack and Vercel reviewers). The momentum through 2026 is behind approach 3.
- Anthropic's two 2026 rewrites, which name hex-coded clichés including its own #D97757 accent, suggest the original 2025 skill had itself become a source of a recognizable look (the "cream, serif, terracotta" style). This is consistent with Impeccable's README showing that look as the "without" default.
- Star counts are very high for single-skill repos (more than 100k). They show popularity and virality, not measured quality, and may include bot or promotional inflation. No source examined measured that inflation.

### Gaps
- Exact star counts could not be pulled via the API (blocked); values are rounded page figures.
- The remotion-dev/skills license could not be confirmed (no LICENSE file in the clone).
- Stars for shadcn's skill, microsoft/skills, and MiniMax-AI/skills were not fetched separately.
- Other niche repos (for example tailwind-specific community skills, 3dviz-pro-max, frontend-design-deslop by samber) were not investigated in depth.

## What evidence of quality exists (benchmarks, reviews, discussion)?

### Takeaway
No independent, controlled benchmark of design skills was found. The evidence consists of vendor before/after demos (Anthropic's blog, Impeccable's README), automated rubric scores of SKILL.md text on Tessl, popularity metrics, and scattered blog and HN commentary.

### Cited Findings
- Anthropic's blog (Nov 2025) motivates the frontend-design skill with "distributional convergence" toward Inter, purple-gradient, white layouts, and shows skill-guided examples — [Claude blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Impeccable presents a same-model, same-brief before/after comparison (a Ligurian guesthouse page) and a case study ("Neo Mirai" conference site). These are self-published demos — [README](https://github.com/pbakaus/impeccable)
- UI UX Pro Max's own README marks the 3dviz companion's demo footage as "Visual inspiration, not a benchmark," an unusually candid disclaimer — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Tessl's registry runs automated quality reviews of skills. Copies of ui-ux-pro-max scored between 58% and 64%, and 12/20 on one review. Reviewers cited a missing "use when" trigger clause, a tagline-like description, length, scripts and data missing from some bundled copies (broken paths), and "general UI/UX knowledge Claude already possesses." Forks of frontend-design scored higher (11/12, 18/20), with criticism of verbosity and missing code examples — [Tessl ui-ux-pro-max](https://tessl.io/registry/skills/github/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max/review); [Tessl frontend-design reviews](https://tessl.io/registry/skills/github/pbakaus/impeccable/frontend-design/review) (via search summaries; Tessl scores the SKILL.md text, not visual output)
- The shadcn skill ships an `evals/` folder and Vercel's guideline skill pins its rules by SHA-256. These are signs of engineering discipline, but neither publishes visual-quality results — repo clones
- HN discussion of "AI slop" design exists in general (for example, commenters noting that AI-generated sites "look AI-ish and easily repel people," and that beige/cream, orange accents, and serif type now read as AI), but no HN thread specifically reviewing these skills was found — [HN search results](https://news.ycombinator.com/item?id=50659873); [hn.svelte mirror item](https://hn.svelte.dev/item/49117099) (snippet only)
- A UI designer's essay (Jul 2026) defines slop as "design with no author," not merely bad design — [Kosta Canatselis](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c) (search snippet)

### Inferences
- The strongest quality signals are verification mechanisms built into the skills themselves: Impeccable's 62-rule detector and hooks, taste-skill's browser gate, and Vercel's `file:line` audit. These make outcomes checkable, unlike pure prompt guidance.

### Gaps
- No public A/B benchmark (for example a Design Arena-style human preference study) comparing these skills was found.
- Reddit discussion was not retrieved. dev.to, snyk.io (a "top Claude skills for UI/UX engineers" article), and hn.svelte.dev were blocked by the network allowlist.

## What are the known weaknesses or criticisms?

### Takeaway
The common criticisms are that anti-slop skills produce a new house style of their own, that they are long, that they partly restate what models already know, that they depend on scripts and runtimes, and that they are weaker on greenfield work than on iterating existing UI.

### Cited Findings
- Convergence on a new cliché: Anthropic's own rewritten skill lists the cream #F4F1EA / terracotta #D97757 / serif look as an AI tell, and Impeccable's README shows that look as the "tasteful default" of an unaided model — [frontend-design SKILL.md](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md); [Impeccable README](https://github.com/pbakaus/impeccable)
- Removing slop is not the same as having taste: the Impeccable announcement concedes "the absence of slop doesn't result in taste" — [YouMind](https://youmind.com/landing/x-viral-articles/impeccable-design-ai-renaissance)
- Impeccable is "strongest on interfaces that already exist," and building new pages is described as the "harder mode." Its live mode carries security caveats (local checkout only; do not weaken a production CSP; runs a package.json validation script with your permissions) — [README](https://github.com/pbakaus/impeccable)
- ui-ux-pro-max: verbosity, weak trigger description, broken script paths in redistributed copies, and redundancy with model knowledge (Tessl). It needs Python 3, and the stale `uipro-cli` npm package is a confusion risk — [Tessl](https://tessl.io/registry/skills/github/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max/review); [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- taste-skill is heavy: Node 22+, a Chromium browser, and many reference files and scripts. It is scoped to company and marketing websites — [GitHub page](https://github.com/Leonxlnx/taste-skill)
- web-artifacts-builder is tied to the claude.ai artifact format, pins Tailwind 3.4.1 (not v4), and has only a one-line aesthetic rule — [SKILL.md](https://github.com/anthropics/skills/blob/main/skills/web-artifacts-builder/SKILL.md)
- brand-guidelines is Anthropic-brand-specific, so it is a template rather than a general tool — [repo](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines)
- Several skills depend on vendors: Stitch skills need Google Stitch, Figma skills need the Figma MCP, MiniMax frontend-dev needs the MiniMax API — [VoltAgent list](https://github.com/VoltAgent/awesome-agent-skills)
- Maintenance: gsap-skills (last commit 2026-04-21), interface-design (2026-06-20), and travisvn/awesome-claude-skills (2026-04-28) are comparatively stale — repo clones

### Inferences
- Users should combine one generative or taste skill (frontend-design, taste-skill, or ui-ux-pro-max) with one verification skill (Impeccable audit, Vercel web-design-guidelines, gstack design-review), plus stack-specific skills (shadcn, GSAP or Emil for motion). No single skill covers generation, consistency, and verification well.

### Gaps
- No systematic user-reported failure data (issue-tracker analysis) was gathered for these repos.
