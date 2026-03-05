# Interaction Patterns

Detailed patterns from the Asana dark theme prototype. Each section includes the structural approach, key style values, and representative code.

---

## Sidebar (220px Left Nav)

Fixed-width left panel with three sections: nav items, insights, projects.

```jsx
<div style={{
  width: 220, background: T.bgSidebar, height: "100%",
  display: "flex", flexDirection: "column",
  borderRight: `1px solid ${T.border}`, flexShrink: 0,
}}>
```

**Nav items**: icon (15px) + label, gap 10, padding `6px 12px`, borderRadius 6. Active item gets `background: T.bgHover, color: T.text`. Inactive: `color: T.textMuted`.

**Badge**: `background: T.accent`, fontSize 10, fontWeight 700, padding `1px 6px`, borderRadius 8, floated right with `marginLeft: "auto"`.

**Section headers**: fontSize 11, fontWeight 600, textTransform uppercase, letterSpacing 0.5, color T.textMuted. "+" button on the right.

**Project list items**: 10×10 colored square (borderRadius 3) + truncated name, fontSize 13, color T.textMuted.

**Trial footer** (bottom): `marginTop: "auto"`, `borderTop: 1px solid ${T.border}`, padding 16. Contains progress ring, CTA button (T.accent bg, borderRadius 6), and "Invite teammates" link.

---

## TopBar (48px Header)

```jsx
<div style={{
  height: 48, background: T.bg,
  borderBottom: `1px solid ${T.border}`,
  display: "flex", alignItems: "center", padding: "0 16px", gap: 12,
}}>
```

**Search bar**: `background: T.bgInput`, borderRadius 6, padding `6px 12px`, with search icon + placeholder text.

**Right actions**: `marginLeft: "auto"`, gap 12 — help icon, create icon, user Avatar.

---

## Slide-Over (Right Panel)

Panels that slide in from the right edge over content.

```jsx
<div style={{
  position: "absolute", top: 0, right: 0,
  width: "50%",  // TaskSlideOver: 50%, ProjectSlideOver: 62%, MessageSlideOver: 55%
  height: "100%", background: T.bg,
  borderLeft: `1px solid ${T.border}`,
  display: "flex", flexDirection: "column",
  animation: "slideInRight 0.3s ease-out",
  zIndex: 20,
}}>
```

**Overlay backdrop**: Sibling div with `position: absolute, inset: 0, background: T.bgOverlay, zIndex: 15`. Click to close.

**Z-index layers**: Overlay = 15, SlideOver = 20, nested TaskDetail = 25.

**Header**: padding `12px 16px`, borderBottom, flex row with action buttons and close chevron.

**Body**: `flex: 1, overflow: "auto"`, padding `16px 20px`.

**Footer**: padding `12px 20px`, borderTop, contains comment input or action buttons.

---

## Push Navigation (ProjectSlideOver)

Two-pane sliding track within a single slide-over container.

```jsx
{/* 200%-wide container holds both panes side-by-side */}
<div style={{
  display: "flex", width: "200%", height: "100%",
  transform: selectedTask ? "translateX(-50%)" : "translateX(0)",
  transition: "transform 0.28s cubic-bezier(0.4,0,0.2,1)",
}}>
  {/* LEFT: project list pane (width: 50%) */}
  {/* RIGHT: task detail pane (width: 50%) */}
</div>
```

**Left pane**: Project header with colored square + name + status badge. Tab bar (Overview, List, Board, Timeline, Dashboard, Messages). Section headers with chevron-down. Task rows with completion circle, name, assignee avatar, due date, priority pill, type pill.

**Right pane**: Back breadcrumb (`← Project Name`, onClick resets selectedTask to null). Task fields displayed as label-value rows (width 80 for labels). Description section below a borderTop separator.

**Column headers**: fontSize 11, fontWeight 600, color T.textMuted. Fixed widths: Assignee 110, Due date 80, Priority 72, Type 82.

---

## AI Summary Block (Inbox)

Expandable card with AI-generated briefing content.

```jsx
{/* Container */}
<div style={{
  background: T.bgCard, borderRadius: 8,
  border: `1px solid ${T.border}`, overflow: "hidden",
}}>
  {/* Collapsed header — always visible */}
  <div onClick={toggle} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
    <AsanaAiIcon size={20} />
    <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Title</span>
    <span style={{ fontSize: 11, color: T.textMuted, marginLeft: "auto" }}>time</span>
    <Icon name="chevron-down" size={14} style={{
      transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.2s",
    }} />
  </div>

  {/* Collapsed preview text */}
  {!expanded && <p style={{ fontSize: 13, color: T.textMuted, padding: "0 16px 14px", paddingLeft: 44, marginTop: -4 }}>Preview...</p>}

  {/* Expanded content */}
  {expanded && (
    <div style={{ borderTop: `1px solid ${T.border}`, padding: "16px 16px 12px" }}>
      {/* Header: AsanaAiIcon + title + thumbs feedback + close */}
      {/* Section headers: fontSize 12, fontWeight 600, textMuted, uppercase, letterSpacing 0.04em */}
      {/* Bullet items: • (textMuted) + blue linked name (fontWeight 500) + textMuted description */}
      {/* Footer: borderTop separator + "Last updated" timestamp */}
    </div>
  )}
</div>
```

**Thumbs feedback**: Two buttons, toggle between null / "up" / "down". Up = T.green, Down = T.accent.

---

## Expandable Card

Generic pattern: collapsed state shows preview, click rotates chevron 180deg and reveals full content.

- Chevron: `transform: rotate(180deg)` when expanded, `transition: "transform 0.2s"`
- Content area: conditionally rendered (not height-animated)

---

## Inline Confirm

Module-scope component (critical — prevents flash on re-render).

Two states:
- **sent**: green circle (T.green) with check icon + green status text
- **skipped**: muted circle (T.textMuted) with arrow-right icon + muted text

```jsx
// Circle: width 32, height 32, borderRadius 50%, animation: popIn 0.4s
// Container: animation: fadeInUp 0.4s
// Text: fontSize 15, fontWeight 500
```

---

## Dismiss Animation

Items slide left and collapse height after being completed or dismissed.

```css
@keyframes dismissItem {
  0%   { opacity:1; max-height:300px; margin-bottom:inherit; padding-top:12px; padding-bottom:12px; transform:translateX(0); }
  40%  { opacity:0; transform:translateX(-16px); max-height:300px; }
  100% { opacity:0; max-height:0; margin-bottom:0; padding-top:0; padding-bottom:0; transform:translateX(-16px); }
}
```

Applied with: `animation: "dismissItem 0.45s ease 0.3s forwards"` (0.3s delay before starting).

---

## Agent Chat (Turn-Based Conversation)

Card-based chat widget with scripted AI turns and user choice buttons.

**Container**: bgCard, borderRadius 10, border, maxHeight 520, flex column.

**Header**: AsanaAiIcon + "Your Assistant" + refresh button (arrow-path icon).

**Messages area**: flex 1, overflow auto, padding `16px 20px`.

**Agent messages**: Left-aligned, AsanaAiIcon (16px) + text bubble (fontSize 13, color T.text, lineHeight 1.6).

**User messages**: Right-aligned, blue bubble (`background: T.blue, borderRadius: "12px 12px 2px 12px"`, padding `8px 14px`, maxWidth 75%).

**Choice buttons**: Pill-shaped (`borderRadius: 20`), `border: 1px solid ${T.blue}`, transparent bg. On hover: fill T.blue, text white. Transition 0.15s.

**Greeting message**: Special layout with clickable bullet items (icon + text). Bullets have hover state (bgHover) and can jump to specific script steps.

**Script structure**:
```js
{ id: "step_id", agent: "message text", delay: 900, choices: [
  { label: "Button text", next: "next_step_id" },
  { label: "Action text", action: "action_key", next: "ack_step_id" },
]}
// autoAdvance: "next_step_id" — auto-advances after delay (no choices shown)
```
