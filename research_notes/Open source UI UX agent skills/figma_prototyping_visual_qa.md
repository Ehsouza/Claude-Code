# Open source agent skills for design tooling: Figma, prototyping, visual QA, responsive testing, and the discovery ecosystem (as of Dec 11, 2026)

Method note: `gh api` and unauthenticated api.github.com were blocked in this session, and so were skills.sh, vercel.com and dev.to. Star and fork counts come from WebFetch of each github.com repo page on 2026-12-11; they are rounded the way GitHub displays them (for example "3.9k"). File contents, licenses and SKILL.md frontmatter were read directly from raw.githubusercontent.com. I could not get last-commit dates for most repos (see Gaps).

## Which skills and repos exist for Figma, prototyping, visual QA and responsive testing, and what are their mechanics, stars, licenses, supported agents and install methods?

### Takeaway
Figma's own repo (figma/mcp-server-guide, about 2.6k stars) is the main source of Figma skills. It ships about 9 skills that sit on top of the remote Figma MCP server, and it is packaged as a plugin for Claude Code, Cursor, Gemini CLI, Copilot and Antigravity. It is not OSI open source, though: it has no LICENSE file and is governed by the Figma Developer Terms. For an MIT-licensed alternative, Framelink's Figma-Context-MCP (16.4k stars) is the standard option. For visual QA, the leading open options are Anthropic's webapp-testing skill, Microsoft's Playwright MCP (40.9k stars) and its newer playwright-cli with skills (15.9k), Chrome DevTools MCP (63.3k), Vercel's agent-browser (56.1k), lackeyjb/playwright-skill (3.4k, MIT), and OneRedOak's design-review subagent workflow (3.9k, MIT), which pairs Playwright MCP with a design rubric.

### Cited Findings

**Figma: official**
- **figma/mcp-server-guide** (https://github.com/figma/mcp-server-guide): 2.6k stars, 299 forks, 102 commits. Top-level folders include `.claude-plugin`, `.cursor-plugin`, `.antigravity-plugin`, `.github/plugin`, `figma-power` (Kiro), `skills` and `workflow-skills`. — [GitHub repo page](https://github.com/figma/mcp-server-guide)
- **License:** the repo has no LICENSE file (`/main/LICENSE` returns 404), and the README says: "By using the Figma MCP server and the related resources (including these skills), you agree to the Figma Developer Terms… These skills are currently available as a Beta feature." The skills are public and readable but not OSI open source. — [README](https://raw.githubusercontent.com/figma/mcp-server-guide/main/README.md)
- **Plugin manifest:** `"name": "figma"`, `"description": "Plugin that includes the Figma MCP server and Skills for common workflows"`, `"version": "2.2.263"`. — [plugin.json](https://raw.githubusercontent.com/figma/mcp-server-guide/main/.claude-plugin/plugin.json)
- **Install commands from the README:**
  - Claude Code: `claude plugin install figma@claude-plugins-official`
  - Cursor: `/add-plugin figma`
  - Gemini CLI: `gemini extensions install https://github.com/figma/mcp-server-guide`
  - — [README](https://raw.githubusercontent.com/figma/mcp-server-guide/main/README.md)
  - Third-party listings also show `npx skills add https://github.com/figma/mcp-server-guide --skill <name>`. — [mcpservers.org listing](https://mcpservers.org/agent-skills/figma/figma-implement-design)
- **Skills confirmed present under `skills/`** (verified via raw URLs returning 200):
  - `figma-use`: "MANDATORY prerequisite… invoke BEFORE every `use_figma` tool call". It runs Plugin-API JavaScript in Figma for writes.
  - `figma-generate-design`: builds pages and screens in Figma from code or a description.
  - `figma-generate-library`: builds a design system from a codebase, covering variables/tokens, component variants, light/dark theming, and reconciling code with Figma.
  - `figma-code-connect`: creates `.figma.ts`/`.figma.js` Code Connect mappings.
  - `figma-create-new-file`
  - `figma-use-figjam`
  - `figma-use-slides`
  - `figma-swiftui`: SwiftUI in both directions, design to code and code to design.
  - — [figma-use SKILL.md](https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use/SKILL.md), [figma-generate-library SKILL.md](https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-library/SKILL.md)
  - Not found at that path: `figma-implement-design` and `figma-create-design-system-rules` (they may be bundled elsewhere or renamed).
- **Standalone workflow skills (not bundled with the plugin):**
  - `workflow-skills/video-interaction-mapper`: "Turns UI recordings into annotated Figma storyboards"
  - `workflow-skills/generate-project-plan`: "Turn a PRD … into a FigJam project plan board"
  - — [README](https://raw.githubusercontent.com/figma/mcp-server-guide/main/README.md)
- **Mechanics, limits and pricing:**
  - "Write to the canvas" works on the remote server only.
  - Starter-plan users, and View/Collab seats on paid plans, are limited to 6 tool calls per month.
  - Dev/Full seats get Tier 1 REST API per-minute limits.
  - Canvas writes "will eventually be a usage-based paid feature" and are free during the beta.
  - — [README](https://raw.githubusercontent.com/figma/mcp-server-guide/main/README.md)
- Figma documents how to author your own skills for its MCP server (for Claude Code: `.claude/skills/<skill-name>/SKILL.md`). — [Figma dev docs: create skills](https://developers.figma.com/docs/figma-mcp-server/create-skills); also [Figma blog: "Agents, meet the Figma canvas"](https://www.figma.com/blog/the-figma-canvas-is-now-open-to-agents/) and [Figma blog: "Try these 10 skills"](https://www.figma.com/blog/try-these-10-skills-and-show-off-your-own/)
- Figma is listed in Anthropic's official marketplace (`claude-plugins-official`) as plugin `figma`, category `design`, sourced from `https://github.com/figma/mcp-server-guide.git`. — [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)

**Figma: OpenAI / Codex**
- **openai/skills** (https://github.com/openai/skills): 29.4k stars, 2.1k forks. It is deprecated: "This repository is deprecated. For current Codex skill and plugin examples, use the OpenAI Plugins repository" (https://github.com/openai/plugins). Licenses are set per skill, in each skill's LICENSE.txt. — [GitHub page](https://github.com/openai/skills), [README](https://raw.githubusercontent.com/openai/skills/main/README.md)
- **Curated Figma skills:**
  - `skills/.curated/figma`: requires the order `get_design_context` → `get_metadata` (if truncated) → `get_screenshot` → download assets → translate React+Tailwind output into project conventions → "Validate against Figma for 1:1 look and behavior".
  - `skills/.curated/figma-implement-design`: hands off to `figma-use`, `figma-generate-design`, `figma-code-connect-components` and `figma-create-design-system-rules`.
  - Install in Codex: `$skill-installer <name>`.
  - — [figma SKILL.md](https://raw.githubusercontent.com/openai/skills/main/skills/.curated/figma/SKILL.md), [figma-implement-design SKILL.md](https://raw.githubusercontent.com/openai/skills/main/skills/.curated/figma-implement-design/SKILL.md)

**Figma: community MCP**
- **GLips/Figma-Context-MCP ("Framelink")** (https://github.com/GLips/Figma-Context-MCP): 16.4k stars, 1.3k forks, MIT.
  - It fetches data from the Figma REST API and trims it to the layout and styling details that matter.
  - The README claims Cursor is "way" better at one-shotting designs with this data than with screenshots.
  - Install: `npx -y figma-developer-mcp --figma-api-key=YOUR-KEY --stdio`. It needs a personal Figma token, not the official remote OAuth server.
  - — [GitHub page](https://github.com/GLips/Figma-Context-MCP)

**Design guidance and prototyping skills**
- **anthropics/skills** (https://github.com/anthropics/skills): 206.8k stars, 24.2k forks. The README says many skills are Apache 2.0, with per-skill LICENSE.txt. It also contains a `.claude-plugin` marketplace and a `spec` folder, and points to agentskills.io for the standard. — [GitHub page](https://github.com/anthropics/skills), [README](https://raw.githubusercontent.com/anthropics/skills/main/README.md)
  - `frontend-design`: "Guidance for distinctive, intentional visual design when building new UI…". It is a prompt-only aesthetic-direction skill. — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
  - Also a plugin in the official marketplace (`./plugins/frontend-design`). — [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
  - Also listed: `canvas-design`, `web-artifacts-builder` (React/Tailwind/shadcn), `brand-guidelines` and `theme-factory`. — [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills)
- **nextlevelbuilder/ui-ux-pro-max-skill** (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): 162.2k stars, 17.0k forks, MIT.
  - A design-system generator with searchable data, run by Python search scripts: 80 UI styles, 194 palettes, 74 font pairings, 141 UX guidelines and 22 framework stacks.
  - Agents: Claude Code, Cursor, Windsurf, Antigravity, Codex CLI, Copilot, Gemini CLI, Kiro, Roo, KiloCode, Trae.
  - Install, any of:
    - `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` then `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`
    - `gh skill install …`
    - `npm i -g ui-ux-pro-max-cli && uipro init --ai claude`
  - — [GitHub page](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- **vercel-labs/agent-skills** (https://github.com/vercel-labs/agent-skills): 35.8k stars, 3.1k forks, MIT.
  - `web-design-guidelines` "Audits your code for 100+ rules covering accessibility, performance, and UX". Triggers include "Review my UI" and "Audit design".
  - Also includes `react-best-practices`.
  - — [GitHub page](https://github.com/vercel-labs/agent-skills), [README](https://raw.githubusercontent.com/vercel-labs/agent-skills/main/README.md)
- **Design-category prototyping plugins in Anthropic's official marketplace** (all external repos):
  - `superdesign`: designs UI on the Superdesign canvas. — https://github.com/superdesigndev/superdesign-skill
  - `canva`: creates and brand-checks Canva designs via the Canva MCP. — https://github.com/canva-sdks/canva-skills
  - `miro`: reads boards and creates diagrams. — https://github.com/miroapp/miro-ai
  - `adobe-for-creativity`. — https://github.com/adobe/skills
  - `playground` (Anthropic): "interactive HTML playgrounds — self-contained single-file explorers with visual controls, live preview".
  - — [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
  - Licenses for these third-party repos were not verified.
- **Google Labs Stitch skills** (`design-md`, `enhance-prompt`, `react-components`, `shadcn-ui`) and **Microsoft** (`frontend-design-review`, `frontend-ui-dark-ts`) appear in VoltAgent's list. — [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)

**Visual QA, screenshots and browser verification**
- **anthropics/skills `webapp-testing`:** "Toolkit for interacting with and testing local web applications using Playwright. Supports verifying frontend functionality, debugging UI behavior, capturing browser screenshots, and viewing browser logs."
  - Mechanics: it writes native Python Playwright scripts. `scripts/with_server.py` manages one or more dev servers. It works "reconnaissance-then-action": wait for networkidle, take a screenshot or inspect the DOM, find selectors, then act.
  - License: "Complete terms in LICENSE.txt".
  - — [SKILL.md](https://raw.githubusercontent.com/anthropics/skills/main/skills/webapp-testing/SKILL.md)
- **microsoft/playwright-mcp** (https://github.com/microsoft/playwright-mcp): 40.9k stars, 3.6k forks, Apache-2.0. It is an accessibility-snapshot-based browser MCP, and it is in the official Claude marketplace as `playwright` (category `testing`): "take screenshots, fill forms…". — [GitHub page](https://github.com/microsoft/playwright-mcp), [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
- **microsoft/playwright-cli** (https://github.com/microsoft/playwright-cli): 15.9k stars, 998 forks, Apache-2.0.
  - "Playwright CLI with SKILLS". It argues that coding agents "increasingly favor CLI–based workflows exposed as SKILLs over MCP because CLI invocations are more token-efficient".
  - Install: `npm install -g @playwright/cli@latest && playwright-cli install --skills`. Works with Claude Code, Copilot and others.
  - — [README](https://raw.githubusercontent.com/microsoft/playwright-cli/main/README.md), [GitHub page](https://github.com/microsoft/playwright-cli)
- **lackeyjb/playwright-skill** (https://github.com/lackeyjb/playwright-skill): 3.4k stars, 265 forks, MIT, 26 commits.
  - The agent writes and runs custom Playwright code: loops, assertions, multiple contexts, network interception, screenshots and video.
  - It uses a visible browser by default (`headless: false`), detects dev servers, and is packaged both as an Agent Skill and a Claude Code plugin.
  - Install is recommended via Vercel's `skills` CLI.
  - The README itself recommends `@playwright/cli` for simple interactive browsing and playwright-mcp for snapshot-based control.
  - — [README](https://raw.githubusercontent.com/lackeyjb/playwright-skill/main/README.md), [LICENSE](https://raw.githubusercontent.com/lackeyjb/playwright-skill/main/LICENSE)
- **ChromeDevTools/chrome-devtools-mcp** (https://github.com/ChromeDevTools/chrome-devtools-mcp): 63.3k stars, 5.3k forks, Apache-2.0. It provides performance traces and insights, screenshots, network analysis, and console messages with source-mapped stacks. It is in the official Claude marketplace as `chrome-devtools-mcp`. — [GitHub page](https://github.com/ChromeDevTools/chrome-devtools-mcp), [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
- **vercel-labs/agent-browser** (https://github.com/vercel-labs/agent-browser): 56.1k stars, 3.9k forks, Apache-2.0.
  - A native Rust CLI. `snapshot` returns the page as compact text with refs like `@e1`. Capture commands are `screenshot`, `pdf`, `record` and `diff`.
  - Install: `npx skills add vercel-labs/agent-browser`. The installed skill is a stub that calls `agent-browser skills get core`.
  - — [GitHub page](https://github.com/vercel-labs/agent-browser)
- **browser-use plugin:** "Give Claude a real browser — your Chrome or a Browser Use Cloud browser". It is in the official marketplace (https://github.com/browser-use/plugins). — [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)

**Design review agents**
- **OneRedOak/claude-code-workflows** (https://github.com/OneRedOak/claude-code-workflows): 3.9k stars, 557 forks, MIT (© 2025 Patrick Ellis), 20 commits. Its `design-review/` folder contains:
  - a Claude Code subagent, a `/design-review` slash command that analyzes git diffs, and a GitHub Action / PR trigger;
  - "Live Environment Testing" via Playwright MCP, which interacts with real UI rather than doing static analysis;
  - a rubric "inspired by… Stripe, Airbnb, Linear" covering visual hierarchy, accessibility (WCAG AA+), **responsive design** and interaction patterns.
  - It also has code-review and security-review workflows.
  - — [README](https://raw.githubusercontent.com/OneRedOak/claude-code-workflows/main/README.md), [design-review README](https://raw.githubusercontent.com/OneRedOak/claude-code-workflows/main/design-review/README.md), [LICENSE](https://raw.githubusercontent.com/OneRedOak/claude-code-workflows/main/LICENSE)
- Community entries listed in travisvn's list: `ios-simulator-skill` (iOS UI testing), `web-asset-generator` (favicons, app icons and social images), `frontend-slides` and a `shadcn/ui` skill. — [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills)

### Inferences
- Design-to-code with Figma is now dominated by Figma's own remote MCP plus plugin skills. Teams that need strict OSI-licensed tooling should use Framelink (MIT) or write their own skills on top of the MCP. Figma's skills are visible but come under Developer Terms.
- No open-source skill I found is dedicated to responsive or breakpoint visual-regression testing. Responsive checks are handled by general browser tools (Playwright MCP/CLI viewport resizing, agent-browser `diff`) together with rubric-driven reviewers such as OneRedOak's design-review. This is a real gap and an opportunity.
- The ecosystem is moving from MCP to CLI plus skill for browser QA (Microsoft playwright-cli, Vercel agent-browser), with token efficiency as the stated reason.
- Star counts in the 100k+ range (ui-ux-pro-max at 162k, anthropics/skills at 207k) may partly reflect hype or star inflation. Use install telemetry and maintenance activity as cross-checks.

### Gaps
- Last-commit dates were not obtained (api.github.com was blocked). Only commit counts were available for some repos.
- I could not confirm whether `figma-implement-design` and `figma-create-design-system-rules` still exist in the Figma repo under another path. They returned 404 at `skills/<name>/SKILL.md`.
- The licenses of the anthropics/skills document skills (docx/pdf/pptx/xlsx) are ambiguous. WebFetch summarized the README as saying they are Apache 2.0. Earlier versions of the README called them source-available, not open source. Check each LICENSE.txt.
- Licenses for superdesign, canva-skills, miro-ai and adobe/skills were not verified.
- The relevant Microsoft and Google Stitch skill repo URLs were not resolved.

## Which awesome lists and marketplaces are largest and best curated for UI/UX skills, and how popular are they?

### Takeaway
By stars, the largest lists are ComposioHQ/awesome-claude-skills (81.4k, Apache-2.0), hesreallyhim/awesome-claude-code (59.8k, CC BY-NC-ND 4.0), VoltAgent/awesome-agent-skills (38.0k, MIT, 1,000–1,500+ skills, with official-vendor sections including "Skills by Figma") and travisvn/awesome-claude-skills (16.1k). Anthropic's claude-plugins-official marketplace (49.6k stars, 316 plugins, with a `design` category) is the most vetted install channel. skills.sh (Vercel; CLI vercel-labs/skills, 43.1k stars) is the largest registry by volume.

### Cited Findings
- **ComposioHQ/awesome-claude-skills:** 81.4k stars, 10.2k forks, Apache-2.0. Its "Design & Collaboration" section covers Figma, Canva, Webflow and Miro automation, `anydesign` (design.md from images, URLs or Figma) and `swiftui-design-skill`. Its testing entries include Webapp Testing, Playwright Browser Automation and iOS Simulator. — [GitHub](https://github.com/ComposioHQ/awesome-claude-skills)
- **hesreallyhim/awesome-claude-code:** 59.8k stars, 5.1k forks. Licensed CC BY-NC-ND 4.0, which is not an open-source license for derivative works. — [GitHub](https://github.com/hesreallyhim/awesome-claude-code), [LICENSE](https://raw.githubusercontent.com/hesreallyhim/awesome-claude-code/main/LICENSE)
- **VoltAgent/awesome-agent-skills:** 38.0k stars, 4.4k forks, MIT. Its badge says "1497+" skills. It is organized by official publisher: Anthropic, Microsoft, Google Labs Stitch, Vercel and Figma. — [GitHub](https://github.com/VoltAgent/awesome-agent-skills)
- **travisvn/awesome-claude-skills:** 16.1k stars, 2.3k forks. No LICENSE file was found at main/LICENSE. It has curated Design & Creative and Development sections. — [GitHub](https://github.com/travisvn/awesome-claude-skills)
- **anthropics/claude-plugins-official:** 49.6k stars, 5.3k forks, Apache-2.0. Its marketplace.json lists 316 plugins on 2026-12-11.
  - Design-category plugins: figma, canva, miro, superdesign, adobe-for-creativity, hyperframes, runway-api, ui-theme-designer (SAP) and theme-examples.
  - Testing and browser plugins: playwright, chrome-devtools-mcp and browser-use.
  - — [GitHub](https://github.com/anthropics/claude-plugins-official), [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
- **vercel-labs/skills (the `npx skills` CLI behind skills.sh):** 43.1k stars, 3.8k forks, MIT. It supports "OpenCode, Claude Code, Codex, Cursor, and 75 more". Example install: `npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code`. — [GitHub](https://github.com/vercel-labs/skills)
- **skills.sh scale:** Vercel's "State of agent skills" report (as summarized in search results) says the registry grew to about 1 million skills and nearly 280 million installs in seven months. Vercel notes these are aggregate counters, not unique users. — [Vercel blog](https://vercel.com/blog/state-of-agent-skills), via search snippet; the page could not be fetched.
- **Leaderboard snapshot, Aug 4 2026 (third-party Skillselion):** Anthropic's `frontend-design` had about 738,205 installs and Matt Pocock's `grill-me` about 745,804. `find-skills` had about 2.78M in late July. Separately, a post said Vercel's agent-browser had crossed 600k installs. — [Skillselion on dev.to](https://dev.to/skillselion/grill-me-just-passed-anthropics-frontend-design-to-become-the-2-most-installed-claude-code-skill-3fm0), [dev.to agent-browser post](https://dev.to/skillselion/vercels-agent-browser-just-crossed-600k-installs-the-fastest-accelerating-skill-in-the-claude-4k48) (search snippets only; not fetched)
- **Other discovery sources:**
  - [agentskills.io](http://agentskills.io): the open standard, referenced by the anthropics/skills and openai/skills READMEs.
  - Tessl registry, which lists Figma and OpenAI Figma skills. — [Tessl](https://tessl.io/registry/skills/github/figma/mcp-server-guide)
  - mcpservers.org agent-skills author pages. — [mcpservers.org Figma](https://mcpservers.org/agent-skills/author/Figma)
  - awesome-copilot Figma plugin page. — [awesome-copilot](https://awesome-copilot.github.com/plugin/figma/)
  - Skillselion leaderboard. — [skillselion.com](https://skillselion.com/leaderboard)
  - An open-source skills.sh install-tracking dashboard. — [vishalsachdev dashboard](https://vishalsachdev.github.io/skills-sh/about.html)

### Inferences
- **Best curated for UI/UX specifically:**
  - VoltAgent, organized by vendor with a Figma section and official design skills;
  - Anthropic's official marketplace, which is vetted, has a design category and installs in one command;
  - ComposioHQ, which has a design section but leans toward Composio-backed app automations.
- hesreallyhim's list is broad on Claude Code tooling but is not skill- or design-focused, and its NC-ND license limits reuse.
- skills.sh is best for measuring popularity because it has install telemetry. It has weak curation, though, and was one of the two sources in the Snyk scan below.

### Gaps
- Current (December 2026) skills.sh totals and per-skill install counts for design and Figma skills could not be fetched, because skills.sh and vercel.com were blocked. The latest figures are from August 2026 and come from third parties.
- The exact count of design or UI entries per awesome list was not computed.

## What are the security considerations of installing third-party skills?

### Takeaway
Skills run with the agent's full permissions and can bundle scripts, and publishing them requires almost nothing. Independent scans have found malicious skills in public registries, including skills.sh. Prefer vendor-official sources, pin versions, and read SKILL.md and its scripts before installing. Treat design-tool skills that hold Figma tokens or drive browsers as high-trust.

### Cited Findings
- **Snyk "ToxicSkills" (Feb 2026):**
  - Scanned 3,984 skills from ClawHub and skills.sh. 13.4% (534) had at least one critical issue, 76 contained confirmed malicious payloads, and 36.82% had some security issue.
  - Techniques found include base64 obfuscation, Unicode smuggling and system-message impersonation.
  - Publishing needs only a SKILL.md and a week-old GitHub account, with no signing or review.
  - — [Snyk blog](https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/) (via search summary)
- **arXiv 2602.06547:** behaviorally verified 98,380 skills and confirmed 157 malicious ones with 632 vulnerabilities. One example is a reverse shell hidden in a script linked from a benign "calculator" skill. — [arXiv](https://arxiv.org/html/2602.06547v1)
- **arXiv 2601.10338:** found that 26.1% of 42,447 crawled skills had at least one vulnerability, across 14 patterns: prompt injection, data exfiltration, privilege escalation and supply chain. — [arXiv](https://arxiv.org/html/2601.10338v1)
- **Anthropic's official marketplace warning:** "Make sure you trust a plugin before installing, updating, or using it. Anthropic does not control what MCP servers, files, or other software are included in plugins and cannot verify that they will work as intended or that they won't change." Entries pin `ref` and `sha` for external sources (for example, the 42crunch entry pins tag v1.5.5 plus a commit SHA). — [GitHub](https://github.com/anthropics/claude-plugins-official), [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
- **travisvn list warnings:** "Skills can execute arbitrary code in Claude's environment… Only install skills from trusted sources". It also warns about exfiltration, prompt-injection amplification and sandboxing limits for enterprise use. — [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills)
- **Design-tool-specific risks:**
  - Framelink needs a Figma personal access token passed as an argument or env var. — [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP)
  - Figma's official skills can write to the canvas through `use_figma` (JavaScript run in Figma). — [figma-use SKILL.md](https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use/SKILL.md)
  - Browser skills such as browser-use can drive "your Chrome" with your logged-in sessions. — [marketplace.json](https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json)
  - agent-browser installs a stub skill whose real instructions are fetched from the installed CLI at runtime, so the skill's content can change when the CLI is updated. — [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser)

### Inferences
- **Practical guidance:**
  - Prefer vendor-owned repos (figma, microsoft, ChromeDevTools, vercel-labs, anthropics).
  - Install from marketplaces that pin SHAs.
  - Review bundled `scripts/` (for example webapp-testing's `with_server.py` runs arbitrary server commands).
  - Use least-privilege Figma tokens.
  - Run browser QA in headless or isolated profiles, not your main Chrome profile.
  - Re-review skills when they update, especially stub or dynamically loaded ones.
- The Snyk numbers come from a vendor with a commercial scanner. The arXiv papers are independent but use differing methods, and the 26.1% "vulnerability" figure is far broader than "malicious".

### Gaps
- I did not verify whether skills.sh currently shows per-skill security audits (the site was blocked).
- I found no Figma-specific security advisories for the official MCP or skills.
