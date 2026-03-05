/**
 * Asana Dark Theme — Design Tokens
 *
 * All visual styling flows through this single `T` object.
 * Every component uses inline styles referencing T values — no CSS files.
 */

/** @type {Record<string, string>} */
export const T = {
  /* ── Backgrounds ── */
  bg:              "#1E1F21",   // Main content area, screens
  bgSidebar:       "#1A1A1C",   // Left sidebar (slightly darker)
  bgCard:          "#2A2B2D",   // Cards, panels, elevated surfaces
  bgInput:         "#2E2F31",   // Input fields, nested card surfaces
  bgHover:         "#353638",   // Hover state for interactive elements
  bgOverlay:       "rgba(0,0,0,0.45)", // Backdrop behind slide-overs/modals

  /* ── Text ── */
  text:            "#FFFFFF",   // Primary text (headings, body, labels)
  textMuted:       "#9CA0A5",   // Secondary text (descriptions, timestamps, icons)
  textPlaceholder: "#6B6F76",   // Placeholder text, disabled states

  /* ── Semantic Colors ── */
  accent:          "#F06A6A",   // Primary CTA, destructive/urgent, badge backgrounds
  blue:            "#4573D2",   // Links, active selection, comment buttons, user-message bubbles
  green:           "#5DA283",   // Success, completed, on-track status, kudos
  amber:           "#EC8D31",   // Warning, medium priority, in-progress status
  pink:            "#E8698D",   // High priority badge, sparkle gradient end
  purple:          "#9B6FD4",   // AI features, type tags, suggested actions, sparkle gradient start

  /* ── Borders ── */
  border:          "#353638",   // Card borders, dividers, input borders (same as bgHover)

  /* ── Avatar Colors ── */
  avatarPink:      "#E8A0BF",   // Marcus Polini
  avatarTeal:      "#5DA283",   // Serene, Marcus Contributor
  avatarBlue:      "#4573D2",   // Jonathan
};

/**
 * Users template — avatar badge pattern.
 * Each user has: name (full), initials (2 chars), color (from T.avatar*).
 * Used by Avatar component for circular initial badges.
 */
export const USERS = {
  marcus:   { name: "Marcus Polini",      initials: "MP", color: T.avatarPink },
  jonathan: { name: "Jonathan",           initials: "Jo", color: T.avatarBlue },
  serene:   { name: "Serene",             initials: "Se", color: T.avatarTeal },
  mc:       { name: "Marcus Contributor", initials: "MC", color: T.avatarTeal },
};

/**
 * Color usage rules:
 *
 * accent (#F06A6A)  → Primary CTAs, urgent due dates, badge backgrounds, trial prompts
 * blue (#4573D2)    → Links, clickable task/project names, active nav, buttons, user chat bubbles
 * green (#5DA283)   → Completed states, success confirmations, on-track status, kudos
 * amber (#EC8D31)   → Warnings, medium priority, in-progress status markers
 * pink (#E8698D)    → High priority tags (PriorityTag), gradient endpoint
 * purple (#9B6FD4)  → AI-related features, type tags, AsanaAiIcon gradient start, suggestions
 *
 * Gradient: purple → pink (used in AsanaAiIcon sparkle SVG)
 *
 * Priority colors:  High → pink, Medium → amber, Low → green
 * Type tag colors:  Research → purple, Prototype → blue, Framework → amber,
 *                   Strategy → green, Process/Setup → textMuted
 */
