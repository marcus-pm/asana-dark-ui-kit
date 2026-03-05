# Animations & Transitions

All keyframes and transition timing from the Asana dark theme prototype.

---

## Keyframes

### slideInRight
Panel entrance from right edge.
```css
@keyframes slideInRight {
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
}
```
Used by: TaskSlideOver, ProjectSlideOver, MessageSlideOver, TaskDetailSlideOver.

### fadeInUp
Content entrance with subtle upward slide.
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
```
Variant in AIBriefing uses `translateY(12px)` for more dramatic entrance.
Used by: posted comments, inline confirms, project cards, CTA sections.

### popIn
Bouncy scale-up for small elements (checkmarks, status circles).
```css
@keyframes popIn {
  from { transform: scale(0); }
  60%  { transform: scale(1.3); }
  to   { transform: scale(1); }
}
```
Used by: InlineConfirm circle (32px success/skip indicator).

### briefingFadeIn
Slow entrance for the AI Briefing content area.
```css
@keyframes briefingFadeIn {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
```
Timing: `1.2s cubic-bezier(0.4, 0, 0.2, 1) both`, with `animationDelay: "0.6s"`.

### typingDot
Three-dot bounce for the typing indicator.
```css
@keyframes typingDot {
  0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
  40%           { opacity: 1;   transform: translateY(-4px); }
}
```
Each dot is staggered: `animation: typingDot 1.2s ease-in-out ${i * 0.2}s infinite`.

### dismissItem
Two-phase exit: slide left + collapse height.
```css
@keyframes dismissItem {
  0%   { opacity: 1; max-height: 300px; margin-bottom: inherit;
         padding-top: 12px; padding-bottom: 12px; transform: translateX(0); }
  40%  { opacity: 0; transform: translateX(-16px); max-height: 300px; }
  100% { opacity: 0; max-height: 0; margin-bottom: 0;
         padding-top: 0; padding-bottom: 0; transform: translateX(-16px); }
}
```
Applied with: `animation: "dismissItem 0.45s ease 0.3s forwards"` (0.3s delay).

### demoPulse
Slow blink for the demo controls live indicator dot.
```css
@keyframes demoPulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.3; }
}
```
Duration: 2s ease-in-out infinite.

### cinematicFadeIn
Full-screen dark fade for scene transitions (account → briefing).
```css
@keyframes cinematicFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```
Timing: `1.4s cubic-bezier(0.4, 0, 0.2, 1) forwards`. Applied to a full-screen overlay div with `background: T.bg`.

---

## Transition Timing Catalog

| Duration | Curve | Usage |
|----------|-------|-------|
| 0.15s | `ease` | Hover states (buttons, nav items, choice pills) |
| 0.2s | `ease` | Word reveal (GenerativeText), chevron rotation, border-color changes |
| 0.28s | `cubic-bezier(0.4,0,0.2,1)` | Push navigation (translateX sliding between panes) |
| 0.3s | `ease-out` | Slide-over entrance (slideInRight), fadeInUp content |
| 0.4s | `ease` | InlineConfirm entrance (fadeInUp + popIn), status transitions |
| 0.45s | `ease` | Dismiss animation (with 0.3s delay = 0.75s total) |
| 1.2s | `cubic-bezier(0.4,0,0.2,1)` | Briefing fade-in (+ 0.6s delay = 1.8s total) |
| 1.4s | `cubic-bezier(0.4,0,0.2,1)` | Cinematic scene transition |

---

## Stagger & Delay Patterns

**GenerativeText phases** (AI Briefing):
- Phase 0: immediate (welcome text)
- Phase 1: 1600ms (invited-by text)
- Phase 2: 3000ms (what's waiting text)
- Phase 3: 4200ms (unused gap)
- Phase 4: 5600ms (project card appears with fadeInUp)
- Phase 5: 7100ms (CTA and collaboration prompt)

**Agent chat typing**: Each step has a custom delay (600–1400ms) simulating typing time. Choices appear 400ms after message renders.

**Typing dots**: 3 dots staggered by 0.2s each (0s, 0.2s, 0.4s).

**Word-by-word reveal**: Default speed 45ms/word (GenerativeText). Heading uses 55ms, body uses 40ms.

---

## Inline Style Patterns

Hover scale (buttons):
```jsx
onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
```

Hover background (interactive items):
```jsx
onMouseEnter={e => e.currentTarget.style.background = T.bgHover}
onMouseLeave={e => e.currentTarget.style.background = "transparent"}
```

Hover color (text links):
```jsx
onMouseEnter={e => e.currentTarget.style.color = T.text}
onMouseLeave={e => e.currentTarget.style.color = T.textMuted}
```
