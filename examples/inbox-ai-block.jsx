/**
 * InboxAiBlock — expandable AI summary card for the Inbox screen.
 * Copy-pasteable example. Imports from reference/.
 */
import { useState } from "react";
import { T } from "../reference/tokens.js";
import { Icon, AsanaAiIcon } from "../reference/icons.js";

export const InboxAiBlock = () => {
  const [expanded, setExpanded] = useState(false);
  const [thumbFeedback, setThumbFeedback] = useState(null); // null | 'up' | 'down'

  const actionItems = [
    { taskTitle: "Design AI functionality and capabilities", detail: "Due today — assigned to you" },
    { taskTitle: "Create product prototypes", detail: "Due Thursday — assigned to you" },
    { taskTitle: "Define activation criteria for self-serve teams", detail: "Due Friday — assigned to you" },
  ];

  const projectUpdates = [
    { projectTitle: "AI-Powered Onboarding Case Study", detail: "Serene completed 2 tasks this week. You have 3 open tasks. Overall progress is on track." },
  ];

  return (
    <div style={{
      background: T.bgCard, borderRadius: 8, marginBottom: 8,
      border: `1px solid ${T.border}`, overflow: "hidden",
    }}>
      {/* Collapsed header — always visible */}
      <div
        onClick={() => setExpanded(v => !v)}
        style={{
          padding: "14px 16px", display: "flex", alignItems: "center",
          gap: 8, cursor: "pointer",
        }}
      >
        <AsanaAiIcon size={20} />
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Your onboarding briefing</span>
        <span style={{ fontSize: 11, color: T.textMuted, marginLeft: "auto" }}>30 min ago</span>
        <span style={{ color: T.textMuted, marginLeft: 8 }}>
          <Icon name="chevron-down" size={14} style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }} />
        </span>
      </div>

      {/* Collapsed preview text */}
      {!expanded && (
        <p style={{
          fontSize: 13, color: T.textMuted,
          padding: "0 16px 14px", paddingLeft: 44, marginTop: -4,
        }}>
          Welcome to Asana, Marcus. You were invited by Jonathan to AI-Powered Onboarding Case Study with 3 assigned tasks.
        </p>
      )}

      {/* Expanded AI briefing block */}
      {expanded && (
        <div style={{ borderTop: `1px solid ${T.border}`, padding: "16px 16px 12px" }}>
          {/* AI block header */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <AsanaAiIcon size={16} />
            <span style={{ fontSize: 14, fontWeight: 600, color: T.text, flex: 1 }}>Onboarding Briefing</span>

            {/* Thumbs feedback */}
            <button
              onClick={() => setThumbFeedback(v => v === "up" ? null : "up")}
              title="Helpful"
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "3px 5px", borderRadius: 4,
                color: thumbFeedback === "up" ? T.green : T.textMuted,
                display: "flex", alignItems: "center",
              }}
            >
              <Icon name="thumb-up" size={15} color={thumbFeedback === "up" ? T.green : T.textMuted} />
            </button>
            <button
              onClick={() => setThumbFeedback(v => v === "down" ? null : "down")}
              title="Not helpful"
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "3px 5px", borderRadius: 4,
                color: thumbFeedback === "down" ? T.accent : T.textMuted,
                display: "flex", alignItems: "center",
              }}
            >
              <Icon name="thumb-up" size={15}
                color={thumbFeedback === "down" ? T.accent : T.textMuted}
                style={{ transform: "scaleY(-1)" }}
              />
            </button>
            <button
              onClick={() => setExpanded(false)}
              title="Close"
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "3px 5px", borderRadius: 4,
                color: T.textMuted, display: "flex", alignItems: "center",
              }}
            >
              <Icon name="x-mark" size={15} color={T.textMuted} />
            </button>
          </div>

          {/* Requires your action */}
          <div style={{ marginBottom: 14 }}>
            <div style={{
              fontSize: 12, fontWeight: 600, color: T.textMuted,
              marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em",
            }}>Requires your action</div>
            <ul style={{
              listStyle: "none", margin: 0, padding: 0,
              display: "flex", flexDirection: "column", gap: 8,
            }}>
              {actionItems.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ color: T.textMuted, marginTop: 1, flexShrink: 0 }}>•</span>
                  <span style={{ fontSize: 13, lineHeight: 1.45 }}>
                    <span style={{ color: T.blue, cursor: "pointer", fontWeight: 500 }}>{item.taskTitle}</span>
                    <span style={{ color: T.textMuted }}> — {item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Project updates */}
          <div style={{ marginBottom: 14 }}>
            <div style={{
              fontSize: 12, fontWeight: 600, color: T.textMuted,
              marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em",
            }}>Project updates</div>
            <ul style={{
              listStyle: "none", margin: 0, padding: 0,
              display: "flex", flexDirection: "column", gap: 8,
            }}>
              {projectUpdates.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ color: T.textMuted, marginTop: 1, flexShrink: 0 }}>•</span>
                  <span style={{ fontSize: 13, lineHeight: 1.45 }}>
                    <span style={{ color: T.blue, cursor: "pointer", fontWeight: 500 }}>{item.projectTitle}</span>
                    <span style={{ color: T.textMuted }}> — {item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div style={{ paddingTop: 10, borderTop: `1px solid ${T.border}` }}>
            <span style={{ fontSize: 12, color: T.textMuted }}>Last updated today, 2:30pm</span>
          </div>
        </div>
      )}
    </div>
  );
};
