/**
 * Asana Dark Theme — Utility Components
 *
 * Self-contained primitives used across screens.
 * Import T from ./tokens.js and Icon from ./icons.js.
 */
import { useState, useEffect, useRef } from "react";
import { T, USERS } from "./tokens.js";
import { Icon } from "./icons.js";

/**
 * Avatar — circular user initial badge.
 * Renders a colored circle with 2-letter initials.
 */
export const Avatar = ({ user, size = 28 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: USERS[user]?.color || T.avatarPink,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.39, fontWeight: 600, color: "#fff",
    flexShrink: 0, lineHeight: 1,
  }}>
    {USERS[user]?.initials || "?"}
  </div>
);

/**
 * PriorityTag — colored priority badge.
 * High → pink, Medium → amber, Low → green.
 */
export const PriorityTag = ({ level }) => {
  const colors = { High: T.pink, Medium: T.amber, Low: T.green };
  return (
    <span style={{
      background: colors[level] || T.border, color: "#fff",
      fontSize: 11, fontWeight: 600, padding: "2px 8px",
      borderRadius: 4, lineHeight: "16px", display: "inline-block",
    }}>
      {level}
    </span>
  );
};

/**
 * TypeTag — purple category badge.
 * Used for task type labels (Framework, Prototype, Strategy, etc.).
 */
export const TypeTag = ({ type }) => (
  <span style={{
    background: T.purple, color: "#fff",
    fontSize: 11, fontWeight: 600, padding: "2px 8px",
    borderRadius: 4, lineHeight: "16px", display: "inline-block",
  }}>
    {type}
  </span>
);

/**
 * GenerativeText — word-by-word reveal animation.
 * Each word fades in and slides up individually.
 *
 * @param {string} text        — full text string
 * @param {number} delayStart  — ms before animation begins
 * @param {number} speed       — ms between each word reveal
 * @param {Function} onComplete — called when all words revealed
 */
export const GenerativeText = ({ text, delayStart = 0, speed = 45, onComplete, style = {} }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const words = text.split(" ");
  const completedRef = useRef(false);
  useEffect(() => {
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setVisibleCount(prev => {
          if (prev >= words.length) {
            clearInterval(interval);
            if (!completedRef.current) { completedRef.current = true; onComplete?.(); }
            return prev;
          }
          return prev + 1;
        });
      }, speed);
      return () => clearInterval(interval);
    }, delayStart);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <span style={style}>
      {words.map((w, i) => (
        <span key={i} style={{
          opacity: i < visibleCount ? 1 : 0,
          transform: i < visibleCount ? "translateY(0)" : "translateY(4px)",
          transition: "opacity 0.2s ease, transform 0.2s ease",
          display: "inline-block", marginRight: 4,
        }}>{w}</span>
      ))}
    </span>
  );
};

/**
 * TypingIndicator — 3-dot bounce animation.
 * Shows when the AI assistant is "typing".
 * Requires @keyframes typingDot in a <style> tag.
 */
export const TypingIndicator = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 0" }}>
    {[0, 1, 2].map(i => (
      <div key={i} style={{
        width: 6, height: 6, borderRadius: "50%", background: T.textMuted,
        animation: `typingDot 1.2s ease-in-out ${i * 0.2}s infinite`,
      }} />
    ))}
  </div>
);

/**
 * renderMentions — highlights @mentions in blue.
 * Splits text on @word boundaries and wraps matches in blue spans.
 */
export const renderMentions = (text) =>
  text.split(/(@\w+)/g).map((part, i) =>
    part.startsWith("@")
      ? <span key={i} style={{ color: T.blue }}>{part}</span>
      : part
  );

/**
 * InlineConfirm — 32px circle with status text.
 * MUST be defined at module scope (not inside a render function)
 * to prevent unmount/remount flash during state transitions.
 *
 * @param {'sent' | 'skipped'} status
 *
 * Requires @keyframes fadeInUp and popIn in a <style> tag.
 */
export const InlineConfirm = ({ status }) => status === "sent" ? (
  <div style={{ display: "flex", alignItems: "center", gap: 10, animation: "fadeInUp 0.4s ease" }}>
    <div style={{
      width: 32, height: 32, borderRadius: "50%", background: T.green,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", flexShrink: 0,
      animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
    }}>
      <Icon name="check" size={14} style={{ color: "#fff" }} />
    </div>
    <span style={{ fontSize: 15, color: T.green, fontWeight: 500 }}>
      Message sent in the AI Onboarding Case Study project!
    </span>
  </div>
) : (
  <div style={{ display: "flex", alignItems: "center", gap: 10, animation: "fadeInUp 0.4s ease" }}>
    <div style={{
      width: 32, height: 32, borderRadius: "50%", background: T.textMuted,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", flexShrink: 0,
      animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
    }}>
      <Icon name="arrow-right" size={14} style={{ color: "#fff" }} />
    </div>
    <span style={{ fontSize: 15, color: T.textMuted, fontWeight: 500 }}>
      Message skipped. You can send one later from the project's Messages tab.
    </span>
  </div>
);
