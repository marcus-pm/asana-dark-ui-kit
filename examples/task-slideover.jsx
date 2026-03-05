/**
 * TaskSlideOver — right-panel task detail with comment input.
 * The most complex slide-over pattern in the design system.
 * Copy-pasteable example. Imports from reference/.
 */
import { useState, useEffect, useRef } from "react";
import { T, USERS } from "../reference/tokens.js";
import { Icon, AsanaAiIcon } from "../reference/icons.js";
import { Avatar, PriorityTag, TypeTag, renderMentions } from "../reference/components.jsx";

const PROJECTS = [
  { name: "AI-Powered Onboarding Case Study", color: "#6A6AE8", status: "On track" },
];

export const TaskSlideOver = ({
  task,
  onClose,
  onCollabEvent,
  prefillComment = "",
  prefillHint = "AI-suggested draft — edit before sending",
  confirmMessage = "Your team will be notified.",
  existingComments = [],
  statusAction = null,
  completeAction = null,
}) => {
  const [commented, setCommented] = useState(false);
  const [statusChanged, setStatusChanged] = useState(false);
  const [markedComplete, setMarkedComplete] = useState(false);
  const [commentText, setCommentText] = useState(prefillComment);
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }, 280);
    return () => clearTimeout(t);
  }, []);

  const proj = PROJECTS[task.project ?? 0];
  const isCompleted = task.due === "Completed";

  return (
    <div style={{
      position: "absolute", top: 0, right: 0, width: "50%", height: "100%",
      background: T.bg, borderLeft: `1px solid ${T.border}`,
      display: "flex", flexDirection: "column",
      animation: "slideInRight 0.3s ease-out", zIndex: 20,
    }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px", borderBottom: `1px solid ${T.border}`,
        display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
      }}>
        {/* Status / Complete button */}
        {isCompleted ? (
          <button style={{
            background: T.green, border: "none", borderRadius: 6,
            padding: "4px 12px", color: "#fff", fontSize: 13, cursor: "default",
            display: "flex", alignItems: "center", gap: 4,
          }}>
            <Icon name="check" size={13} style={{ marginRight: 4 }} />Completed
          </button>
        ) : statusAction && !statusChanged ? (
          <button
            onClick={() => { setStatusChanged(true); onCollabEvent?.(statusAction.eventId || "status_update"); }}
            style={{
              background: statusAction.color || T.amber, border: "none", borderRadius: 6,
              padding: "4px 12px", color: "#fff", fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 4, transition: "transform 0.15s",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <Icon name="check-circle" size={13} style={{ marginRight: 4 }} />{statusAction.label}
          </button>
        ) : (
          <button
            onClick={completeAction ? () => { setMarkedComplete(true); onCollabEvent?.(completeAction.eventId); } : undefined}
            style={{
              background: markedComplete ? T.green : T.bgCard,
              border: markedComplete ? "none" : `1px solid ${T.border}`,
              borderRadius: 6, padding: "4px 12px",
              color: markedComplete ? "#fff" : T.text,
              fontSize: 13, cursor: completeAction ? "pointer" : "default",
              display: "flex", alignItems: "center", gap: 4,
            }}
          >
            <Icon name="check" size={13} style={{ marginRight: 4 }} />
            {markedComplete ? "Completed" : "Mark complete"}
          </button>
        )}

        {/* Action icons */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {["thumb-up", "paper-clip", "expand", "link", "ellipsis-h"].map((name, i) => (
            <Icon key={i} name={name} size={14} style={{ color: T.textMuted, cursor: "pointer", padding: "2px 4px" }} />
          ))}
          <span onClick={onClose} style={{ color: T.textMuted, cursor: "pointer", padding: "2px 6px" }}>
            <Icon name="chevron-right" size={16} />
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflow: "auto", padding: "16px 20px" }}>
        {/* Visibility notice */}
        <div style={{
          fontSize: 11, color: T.textMuted, marginBottom: 12,
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <Icon name="lock" size={12} style={{ color: T.textMuted, marginRight: 4 }} />
          This task is visible to members of {proj.name}
          <span style={{ marginLeft: "auto", color: T.blue, fontSize: 11, cursor: "pointer" }}>Make public</span>
        </div>

        {/* Title */}
        <h2 style={{ fontSize: 20, fontWeight: 500, color: T.text, marginBottom: 20 }}>{task.title}</h2>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {[
            ["Assignee", (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Avatar user={task.assignee} size={24} />
                <span style={{ color: T.text, fontSize: 13 }}>{USERS[task.assignee]?.name}</span>
              </div>
            )],
            ["Due date", (
              <span style={{
                color: task.due === "Today" ? T.accent : isCompleted ? T.green : T.text,
                fontSize: 13,
              }}>
                <Icon name="calendar" size={13} style={{ marginRight: 3, verticalAlign: "middle" }} />
                {task.due}
              </span>
            )],
            ["Priority", <PriorityTag level={task.priority} />],
            ["Deliverable", <TypeTag type={task.type} />],
            ["Projects", <span style={{ color: T.text, fontSize: 13 }}>{proj.name}</span>],
          ].map(([label, val], idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ color: T.textMuted, fontSize: 13, width: 100 }}>{label}</span>
              {val}
            </div>
          ))}
        </div>

        {/* Description */}
        <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 16, marginBottom: 20 }}>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: T.text, marginBottom: 8 }}>Description</h4>
          <p style={{ fontSize: 13, color: T.textMuted, lineHeight: 1.6 }}>
            {task.description || "No description provided."}
          </p>
        </div>

        {/* Existing comments */}
        {existingComments.length > 0 && (
          <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 16, marginBottom: 16 }}>
            <h4 style={{
              fontSize: 12, fontWeight: 600, color: T.textMuted, marginBottom: 12,
              textTransform: "uppercase", letterSpacing: 0.5,
            }}>Comments</h4>
            {existingComments.map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <Avatar user={c.user} size={28} />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{USERS[c.user]?.name}</span>
                    <span style={{ fontSize: 11, color: T.textMuted }}>{c.time}</span>
                  </div>
                  <p style={{ fontSize: 13, color: T.text, lineHeight: 1.5 }}>{renderMentions(c.text)}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Posted comment */}
        {commented && (
          <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 16 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <Avatar user="marcus" size={28} />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Marcus Polini</span>
                  <span style={{ fontSize: 11, color: T.textMuted }}>just now</span>
                </div>
                <p style={{ fontSize: 13, color: T.text, lineHeight: 1.5 }}>{renderMentions(commentText)}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: "12px 20px", borderTop: `1px solid ${T.border}`, flexShrink: 0 }}>
        {!commented ? (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <Avatar user="marcus" size={28} />
            <div style={{ flex: 1 }}>
              <textarea
                ref={textareaRef}
                value={commentText}
                onFocus={() => setFocused(true)}
                onChange={e => setCommentText(e.target.value)}
                style={{
                  width: "100%", background: T.bgInput,
                  border: `1px solid ${focused ? T.blue : T.border}`,
                  borderRadius: 6, padding: "8px 12px",
                  color: focused ? T.text : T.textPlaceholder,
                  fontSize: 13, resize: "none", height: 60,
                  fontFamily: "inherit", outline: "none",
                  fontStyle: focused ? "normal" : "italic",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s, color 0.2s",
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                <span style={{
                  fontSize: 11, color: T.textPlaceholder,
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  <AsanaAiIcon size={14} /> {prefillHint}
                </span>
                <button
                  onClick={() => { setCommented(true); onCollabEvent?.(); }}
                  style={{
                    background: T.blue, color: "#fff", border: "none",
                    borderRadius: 6, padding: "6px 16px", fontSize: 13, cursor: "pointer",
                  }}
                >Comment</button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button onClick={onClose} style={{
              background: T.bgCard, border: `1px solid ${T.border}`,
              borderRadius: 6, padding: "6px 16px", fontSize: 13,
              color: T.text, cursor: "pointer",
            }}>Close</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
};
