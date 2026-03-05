/**
 * HomeScreen — simplified home layout.
 * Demonstrates the overall page structure: sidebar + topbar + content area.
 * Copy-pasteable example. Imports from reference/ and other examples.
 */
import { T, USERS } from "../reference/tokens.js";
import { Icon, AsanaAiIcon } from "../reference/icons.js";
import { Avatar } from "../reference/components.jsx";
import { Sidebar } from "./sidebar.jsx";
import { TopBar } from "./topbar.jsx";

const TASKS = [
  { id: 1, title: "Design AI functionality and capabilities", project: "AI-Po...", due: "Today" },
  { id: 2, title: "Create product prototypes", project: "AI-Po...", due: "Thursday" },
  { id: 3, title: "Define activation criteria for self-serve teams", project: "AI-Po...", due: "Friday" },
  { id: 4, title: "Develop success metrics and measurement plan", project: "AI-Po...", due: "Tomorrow" },
  { id: 5, title: "Create experimentation framework", project: "AI-Po...", due: "Saturday" },
  { id: 6, title: "Compile 10-slide presentation", project: "AI-Po...", due: "Sunday" },
];

export const HomeScreen = ({ onNavigate }) => (
  <div style={{ width: "100%", height: "100%", background: T.bg, display: "flex", position: "relative" }}>
    <Sidebar activeItem="Home" onNavigate={onNavigate} />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
      <TopBar />
      <div style={{ flex: 1, overflow: "auto", padding: "24px 32px" }}>
        {/* Date + greeting */}
        <div style={{ marginBottom: 4, fontSize: 13, color: T.textMuted }}>Tuesday, March 3</div>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: 24,
        }}>
          <h1 style={{ fontSize: 24, fontWeight: 500, color: T.text }}>Good afternoon, Marcus</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12, color: T.textMuted }}>
            <span>My week</span>
            <span>1 task completed</span>
            <span><Icon name="users" size={12} style={{ marginRight: 4 }} />5 collaborators</span>
            <span style={{ color: T.blue, cursor: "pointer" }}>
              <Icon name="cog" size={12} style={{ marginRight: 4 }} />Customize
            </span>
          </div>
        </div>

        {/* AI Assistant card (static version) */}
        <div style={{
          background: T.bgCard, borderRadius: 10,
          border: `1px solid ${T.border}`, marginBottom: 24, overflow: "hidden",
        }}>
          {/* Header */}
          <div style={{
            padding: "14px 20px", borderBottom: `1px solid ${T.border}`,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <AsanaAiIcon size={18} />
            <span style={{ fontSize: 15, fontWeight: 600, color: T.text }}>Your Assistant</span>
            <span style={{
              marginLeft: "auto", display: "flex", alignItems: "center",
              gap: 5, fontSize: 12, color: T.textMuted, cursor: "pointer",
            }}>
              <Icon name="arrow-path" size={12} /> Refresh
            </span>
          </div>

          {/* Content sections */}
          <div style={{ padding: "14px 20px", borderBottom: `1px solid ${T.border}` }}>
            <div style={{
              fontSize: 11, fontWeight: 600, color: T.accent, marginBottom: 12,
              textTransform: "uppercase", letterSpacing: 0.5,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.accent }} />
              Needs your attention
            </div>
            <div style={{ padding: "12px 14px", background: T.bgInput, borderRadius: 8, marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Avatar user="jonathan" size={22} />
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Jonathan</span>
                <span style={{ fontSize: 11, color: T.textMuted }}>commented on "Create product prototypes"</span>
              </div>
              <p style={{ fontSize: 13, color: T.textMuted, lineHeight: 1.5, paddingLeft: 30 }}>
                "Can you make sure the prototype covers both the onboarding flow and the return-visit home experience?"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                <button style={{
                  background: T.blue, color: "#fff", border: "none",
                  borderRadius: 6, padding: "5px 14px", fontSize: 12, cursor: "pointer",
                }}>Reply</button>
                <button style={{
                  background: "none", border: "none", fontSize: 12,
                  color: T.textMuted, cursor: "pointer",
                }}>Dismiss</button>
              </div>
            </div>
          </div>
        </div>

        {/* My tasks card */}
        <div style={{
          background: T.bgCard, borderRadius: 10,
          border: `1px solid ${T.border}`, overflow: "hidden",
        }}>
          <div style={{
            padding: "14px 20px", borderBottom: `1px solid ${T.border}`,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <Avatar user="marcus" size={28} />
            <span style={{ fontSize: 15, fontWeight: 600, color: T.text }}>My tasks</span>
            <Icon name="lock" size={12} style={{ color: T.textMuted }} />
            <span style={{ marginLeft: "auto", color: T.textMuted, cursor: "pointer" }}>
              <Icon name="ellipsis-h" size={16} />
            </span>
          </div>
          <div style={{
            display: "flex", gap: 16, padding: "10px 20px",
            borderBottom: `1px solid ${T.border}`,
          }}>
            {["Upcoming", "Overdue (2)", "Completed"].map((tab, i) => (
              <span key={tab} style={{
                fontSize: 13,
                color: i === 0 ? T.text : T.textMuted,
                fontWeight: i === 0 ? 600 : 400,
                borderBottom: i === 0 ? `2px solid ${T.text}` : "none",
                paddingBottom: 6, cursor: "pointer",
              }}>{tab}</span>
            ))}
          </div>
          {TASKS.map(task => (
            <div key={task.id} style={{
              display: "flex", alignItems: "center", padding: "8px 20px",
              borderBottom: `1px solid ${T.border}`, cursor: "pointer", gap: 12,
            }}
              onMouseEnter={e => e.currentTarget.style.background = T.bgHover}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <div style={{
                width: 16, height: 16, borderRadius: "50%",
                border: `2px solid ${T.border}`, flexShrink: 0,
              }} />
              <span style={{
                flex: 1, fontSize: 13, color: T.text,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>{task.title}</span>
              <span style={{
                fontSize: 11, color: T.textMuted, padding: "2px 8px",
                background: T.bgInput, borderRadius: 4, flexShrink: 0,
              }}>{task.project}</span>
              <span style={{
                fontSize: 12, minWidth: 70, textAlign: "right", flexShrink: 0,
                color: task.due === "Today" ? T.accent : T.textMuted,
              }}>{task.due}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <style>{`
      @keyframes fadeInUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
      @keyframes dismissItem {
        0%   { opacity:1; max-height:300px; transform:translateX(0); }
        40%  { opacity:0; transform:translateX(-16px); max-height:300px; }
        100% { opacity:0; max-height:0; margin-bottom:0; padding:0; transform:translateX(-16px); }
      }
    `}</style>
  </div>
);
