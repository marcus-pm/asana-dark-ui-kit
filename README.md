# Asana Dark UI Kit

An AI-agent-consumable design system extracted from a high-fidelity Asana dark theme prototype. Feed `CLAUDE.md` to an AI coding agent and produce Asana-feeling UIs without access to the original prototype.

## What This Is

A complete reference kit containing:
- **26 design tokens** matching Asana's dark theme
- **35 Hero Icon SVG paths** embedded inline (no dependencies)
- **7 utility components** (Avatar, PriorityTag, TypeTag, GenerativeText, TypingIndicator, renderMentions, InlineConfirm)
- **8 keyframe animations** with exact timing values
- **6 interaction patterns** (slide-over, push nav, expandable card, agent chat, dismiss, inline confirm)
- **5 copy-pasteable example components** (Sidebar, TopBar, TaskSlideOver, InboxAiBlock, HomeScreen)

## How to Use

### Method 1: CLAUDE.md Import (Recommended)
Point your AI agent at `CLAUDE.md`. It contains all tokens, typography, spacing, component catalog, interaction patterns, and animation timing in a dense format optimized for LLM context windows.

### Method 2: Copy Into Project
Copy `reference/` files directly into your project. Components import from each other:
```
reference/tokens.js    → T object, USERS
reference/icons.js     → ICON_PATHS, Icon, AsanaAiIcon
reference/components.jsx → Avatar, PriorityTag, etc.
```

### Method 3: Reference Alongside
Keep this repo as a sibling reference while building. Use `examples/` as starting points and `reference/patterns.md` + `reference/animations.md` for detailed implementation guidance.

## File Inventory

```
CLAUDE.md                    — Agent priming document (primary artifact)
README.md                    — This file
reference/
  tokens.js                  — Design tokens (T object) + USERS template
  icons.js                   — 35 Hero Icon paths + Icon + AsanaAiIcon components
  components.jsx             — 7 utility components
  patterns.md                — Interaction pattern documentation
  animations.md              — Keyframe + transition reference
examples/
  sidebar.jsx                — 220px left nav
  topbar.jsx                 — 48px header bar
  task-slideover.jsx         — Task detail panel (most complex)
  inbox-ai-block.jsx         — Expandable AI summary card
  home-screen.jsx            — Full page layout
assets/
  asana-logo.png             — Asana logo
  gate.png                   — Onboarding illustration
  asana-ai-icon.svg          — Standalone AI sparkle icon
```

## Priming Workflow

1. Start a new conversation with your AI coding agent
2. Include `CLAUDE.md` in the context (paste, attach, or reference via CLAUDE.md file)
3. Ask it to build a component or screen
4. For complex patterns, point it to specific files in `reference/` or `examples/`

## Tech Stack

- React (JSX)
- All styles are inline `style={{}}` objects — no CSS files
- No external dependencies beyond React
- Design tokens via a plain JS object (`T`)
- Icons via embedded SVG paths (no icon library)

## Design Principles

- Dark theme only (`#1E1F21` base)
- System font stack (no custom fonts)
- No emojis — Hero Icons for all iconography
- Single-file architecture friendly
- Module-scope components where re-render stability matters
