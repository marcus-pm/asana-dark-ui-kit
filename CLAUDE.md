# Asana Dark Theme — AI Agent Design Kit

You are building UIs that match Asana's dark theme. This file contains everything you need. All styles are inline via the `T` token object — no CSS files. No emojis in UI — use Hero Icons via the `Icon` component.

## Design Tokens (`T` object)

| Token | Value | Usage |
|-------|-------|-------|
| `bg` | `#1E1F21` | Main content background |
| `bgSidebar` | `#1A1A1C` | Left sidebar (darker) |
| `bgCard` | `#2A2B2D` | Cards, panels, elevated surfaces |
| `bgInput` | `#2E2F31` | Input fields, nested surfaces |
| `bgHover` | `#353638` | Hover states for interactive elements |
| `bgOverlay` | `rgba(0,0,0,0.45)` | Backdrop behind modals/slide-overs |
| `text` | `#FFFFFF` | Primary text |
| `textMuted` | `#9CA0A5` | Secondary text, descriptions, timestamps |
| `textPlaceholder` | `#6B6F76` | Placeholder text, disabled states |
| `accent` | `#F06A6A` | Primary CTA, urgent indicators, badges |
| `blue` | `#4573D2` | Links, active states, comment buttons |
| `green` | `#5DA283` | Success, completed, on-track |
| `amber` | `#EC8D31` | Warning, medium priority, in-progress |
| `pink` | `#E8698D` | High priority, gradient endpoint |
| `purple` | `#9B6FD4` | AI features, type tags, gradient start |
| `border` | `#353638` | All borders and dividers |
| `avatarPink` | `#E8A0BF` | Avatar color |
| `avatarTeal` | `#5DA283` | Avatar color |
| `avatarBlue` | `#4573D2` | Avatar color |

## Typography

- **Font family**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`
- **Scale**: 9px (labels) → 11px (tags/badges) → 12px (captions) → 13px (body) → 14px (nav/inputs) → 15px (card titles) → 16px (subtitles) → 18–20px (task titles) → 24px (page headings) → 28px (hero)
- **Weights**: 400 (body), 500 (task titles, page headings, CTAs), 600 (nav items, card headers, section labels), 700 (badges, create button)
- **Section headers**: `fontSize: 11–12, fontWeight: 600, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.04–0.5em`

## Spacing

- **Padding**: 8 (tight) / 12 (compact) / 16 (standard) / 20 (content) / 24 (spacious) / 32 (page)
- **Gap**: 4 (dots) / 6 (tight) / 8 (standard) / 10 (rows) / 12 (sections) / 16 (cards)
- **Margin bottom**: 4–8 (inline) / 12–16 (sections) / 20–24 (blocks) / 32 (page sections)

## Border Radius

- 3px — project color squares
- 4px — tags, badges, small pills
- 6px — buttons, inputs, nav items, cards (small)
- 8px — content cards, inbox items
- 10px — large cards (assistant, my tasks)
- 50% — avatars, dots, completion circles

## Layout Constants

- **Sidebar**: 220px wide, `T.bgSidebar`
- **TopBar**: 48px tall, `T.bg`
- **Slide-over widths**: TaskSlideOver 50%, TaskDetail 52%, MessageSlideOver 55%, ProjectSlideOver 62%
- **Push nav track**: 200% wide container, `translateX(-50%)` to show right pane
- **Max content width**: 620px (briefing), unconstrained elsewhere
- **Chat max-height**: 520px

## Color Usage Rules

- **accent** for primary CTAs, urgent due dates, notification badges, trial prompts
- **blue** for links/clickable names, active nav, Comment/Reply/Send buttons, user chat bubbles
- **green** for completed states, success confirms, on-track status, kudos
- **amber** for warnings, in-progress markers, medium priority
- **pink** for High priority only (PriorityTag)
- **purple** for AI features (AsanaAiIcon gradient, type tags, suggested actions)
- **Priority mapping**: High→pink, Medium→amber, Low→green

## Component Catalog

| Component | Props | Purpose |
|-----------|-------|---------|
| `Icon` | `name, size=16, color, style` | Hero Icon SVG from 35-icon dictionary |
| `AsanaAiIcon` | `size=14` | Purple-pink gradient sparkle (AI indicator) |
| `Avatar` | `user, size=28` | Circular initial badge |
| `PriorityTag` | `level` | Colored priority badge (High/Medium/Low) |
| `TypeTag` | `type` | Purple category badge |
| `GenerativeText` | `text, delayStart, speed=45, onComplete, style` | Word-by-word reveal |
| `TypingIndicator` | — | 3-dot bounce animation |
| `renderMentions` | `(text) → JSX` | Highlights @mentions in blue |
| `InlineConfirm` | `status='sent'\|'skipped'` | 32px circle + status text (module scope!) |

## Interaction Patterns

**Slide-Over**: `position: absolute, top: 0, right: 0`, animated with `slideInRight 0.3s ease-out`. Overlay sibling at z-index 15, panel at z-index 20. Click overlay to close.

**Push Navigation**: 200%-wide flex container. Two panes side by side. `transform: translateX(-50%)` with `transition: 0.28s cubic-bezier(0.4,0,0.2,1)` slides to second pane. Back breadcrumb resets.

**Expandable Card**: Chevron rotates 180deg (`transition: transform 0.2s`). Content conditionally rendered.

**Inline Confirm**: Define at MODULE SCOPE to prevent flash. Green circle (sent) or muted circle (skipped) with popIn + fadeInUp animations.

**Dismiss**: `animation: dismissItem 0.45s ease 0.3s forwards` — slides left 16px, then collapses height to 0.

**Agent Chat**: Turn-based scripted conversation. Messages alternate agent (left, with AsanaAiIcon) and user (right, blue bubble `borderRadius: 12px 12px 2px 12px`). Choice buttons are pills (`borderRadius: 20, border: 1px solid T.blue`).

## Animation Timing

| Duration | Curve | Usage |
|----------|-------|-------|
| 0.15s | ease | Hover states |
| 0.2s | ease | Chevron rotation, border transitions |
| 0.28s | cubic-bezier(0.4,0,0.2,1) | Push navigation |
| 0.3s | ease-out | Slide-over entrance |
| 0.4s | ease / cubic-bezier(0.34,1.56,0.64,1) | InlineConfirm |
| 0.45s+0.3s delay | ease | Dismiss animation |
| 1.2s+0.6s delay | cubic-bezier(0.4,0,0.2,1) | Briefing fade-in |
| 1.4s | cubic-bezier(0.4,0,0.2,1) | Cinematic scene transition |

## Anti-Patterns

- No emojis — use `Icon` component with Hero Icons
- No CSS files — all styles inline via `T` object
- No CSS-in-JS libraries — plain `style={{}}` objects
- No external icon libraries — `ICON_PATHS` dictionary has 35 icons
- `InlineConfirm` must be module-scope (not inside render functions)
- `sessionStorage` for ephemeral UI state (e.g., chat widget visibility)

## Reference Files

- `reference/tokens.js` — `T` object with JSDoc, `USERS` template, color usage rules
- `reference/icons.js` — `ICON_PATHS` (35 icons), `Icon` component, `AsanaAiIcon`
- `reference/components.jsx` — Avatar, PriorityTag, TypeTag, GenerativeText, TypingIndicator, renderMentions, InlineConfirm
- `reference/patterns.md` — Detailed prose + code for each interaction pattern
- `reference/animations.md` — All keyframes with exact values + transition catalog
- `examples/` — Copy-pasteable Sidebar, TopBar, TaskSlideOver, InboxAiBlock, HomeScreen
- `assets/` — asana-logo.png, gate.png, asana-ai-icon.svg
