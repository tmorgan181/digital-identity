# Digital Identity

A self-paced, ten-module course on internet safety, data awareness, and digital manipulation. Vanilla HTML/CSS/JS, no build step, no framework, no server required beyond something to serve static files.

## Running it locally

```
python -m http.server 8420
```

Then open `http://localhost:8420`. (A `.claude/launch.json` config is included if you're using Claude Code's preview tooling.) You can also just double-click `index.html` — everything works over `file://` except the folder-picker tools, which are more reliable served over `http://`.

Progress, saved reflections, checklist steps, and theme/appearance settings are all stored in `localStorage` on whatever browser you use. Nothing is sent over a network.

## Structure

```
/modules        one HTML file per course module (01-10)
/tools          interactive tools: Facebook data viewer, footprint checker, threat quiz
/assets         shared style.css and course.js (progress tracking, theming, shared components)
/data           local personal data exports (gitignored — never commit this)
index.html      course home
```

## Design system

Every page pulls from `assets/style.css`, which defines three color palettes (Grounded, Neon, Terminal), each with a light and dark mode — six combinations total, switchable from the gear icon in the bottom-right corner of any page. That same panel also has a "reduced effects" toggle (turns off Neon's glow and Terminal's CRT scanlines) and a reset button for progress data.

## Adding a module

1. Copy the structure of an existing module (`modules/01-how-it-works.html` is a clean reference).
2. Each module needs: a hook sentence, prose content, and at least one interactive element — a `data-scenario` multiple choice block, a `.reflection` text box, a `.checklist-item` step tracker, or a `.tool-callout` linking to one of the tools.
3. The module's title/hook/file/id are registered in the `MODULES` array in `assets/course.js` — that single array drives the sidebar, the home page grid, prev/next navigation, and the threat quiz's routing logic.
4. Include the two script tags at the bottom (`course.js` then `initModulePage('NN')`) and the anti-flash theme script in `<head>` (copy from any existing module).

## Tools

- **Facebook Data Viewer** (`tools/facebook-viewer.html`) — parses a user's Facebook "Download Your Information" HTML export entirely client-side (no upload, no network call) and visualizes advertisers, targeting categories, location history, and security events. Linked from Module 3 (Identity Online).
- **Footprint Checker** (`tools/footprint-checker.html`) — a guided six-step self-search checklist (Google, images, data brokers, Facebook privacy, off-platform activity, HaveIBeenPwned).
- **Threat Level Quiz** (`tools/threat-quiz.html`) — five diagnostic questions that route a visitor to the module most relevant to their current situation.
