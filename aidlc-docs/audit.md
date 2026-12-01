# AI-DLC Audit Trail

Chronological log of user requirements, clarifications, architectural decisions, and approval gates.

## 2026-11-16 — Phase 1: Inception
1. **Initial Intent**: User requested a portfolio website using Next.js stack and the Vercel ecosystem.
2. **Clarification Round 1 (Role, Scope, Vercel Tools)**:
   - Role focus: **Full-Stack / Software Engineer**
   - Core sections: **Hero + Featured Case Studies** (paired with Stack/Experience and Contact)
   - Vercel ecosystem: **Vercel Analytics, Speed Insights, and Dynamic OG Images (`next/og`)**
   - Visual expectation: **"có thể wow hơn được không"** -> Elevated to interactive kinetic Bento showcase + live Engineering Workbench + `⌘K` Command Palette.
3. **Clarification Round 2 (Content, Layout, Localization, Transitions)**:
   - Localization: **Include EN / VI language switcher**
   - Data source: **Generated sample showcase stored in a single editable JSON file (`src/data/portfolio.json`)**
   - Contact flow: **Quick-Copy Email + Pre-filled `mailto:` Contact Drawer**
   - Visual style: **Bento Grid + Glassmorphism & Aurora Gradients**
   - Navigation motion: **View Transitions when navigating from project list to detail (`/projects/[slug]`)**
4. **Clarification Round 3 (Theming & Governance)**:
   - Color system: **Dynamic CSS-configurable theme** allowing live palette switching + easy CSS token editing in `src/styles/tokens.css` (built-in presets: *Nordic Glacier*, *Sapphire Amber*, *Midnight Jade*, *Baltic Slate*, plus Dark/Light mode).
   - Process standard: **Adopt AWS AI-DLC standard instructions** (`AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/ai-dlc-workflow.mdc`, `.aidlc-rule-details/`, and `aidlc-docs/`).
5. **Approval Gate**: User approved `implementation_plan.md` to transition from Inception to Construction.

## 2026-11-16 — Phase 2 & 3: Construction & Operations Complete
6. **Implementation**: Scaffolded Next.js 16.4.6 App Router (`TypeScript`, `Vanilla CSS Modules`, `framer-motion`, `lucide-react`, `@vercel/analytics`, `@vercel/speed-insights`).
7. **Design & Features Delivered**:
   - Dynamic CSS Theme System (`src/styles/tokens.css`) with 4 live Aurora palettes (`glacier`, `sapphire`, `jade`, `baltic`) and Light/Dark modes.
   - Single bilingual JSON data file (`src/data/portfolio.json`) supporting instant EN / VI switching.
   - Bento Grid layout with Frosted Glassmorphism, Multi-layer Aurora Gradients, Interactive Engineering Workbench, `⌘K` Command Palette, Contact Drawer, and Native View Transitions (`view-transition-name`) to `/projects/[slug]`.
   - Dynamic `next/og` social cards, `sitemap.xml`, `robots.txt`, and AI-DLC harness steering files.

## 2026-11-30 — Typography Update
8. **Font Update (`Be Vietnam Pro`)**: Replaced `Syne` and `Plus_Jakarta_Sans` in `src/app/layout.tsx` with `Be_Vietnam_Pro` (`subsets: ["latin", "vietnamese"]`, weights `400–800`) mapped to `--font-sans` and aliased `--font-display: var(--font-sans)` in `src/styles/tokens.css`, keeping `JetBrains_Mono` for `--font-mono`.
9. **Live Products Integration (`Xưởng Phần Mềm` & `TienIchDev`)**: Added bilingual `products` data to `src/data/portfolio.json` (`https://xuong-phan-mem.pages.dev/` and `https://tien-ich-dev.pages.dev/`), created `src/components/ProductsBento.tsx` + `ProductsBento.module.css` between Hero and Case Studies, and wired quick-launch entries into `CommandPalette.tsx` and `ContactBento.tsx` footer.
10. **Custom App Icon (`pvs`)**: Removed default Next.js `src/app/favicon.ico` and added custom `src/app/icon.svg` + `src/app/apple-icon.tsx` (`next/og`) featuring the `pvs` monogram in the Aurora Glacier style.
11. **Personal Profile, Domain, Stats, Experience & Education**: Updated `profile.email` to `phungvansyhbfw@gmail.com`, removed social/CV links from Hero and Command Palette, set default site URL to `https://syphung.is-a.dev` (`layout.tsx`, `sitemap.ts`, `robots.ts`), updated stats (`5+`, `50+`, `1M+`/`1Tr+`), replaced experience timeline with `LG CNS`, `NGSC`, and `VNPT`, and added Education (`HUST 2017–2022`, `Nguyen Hue High School for the Gifted 2014–2017`).
