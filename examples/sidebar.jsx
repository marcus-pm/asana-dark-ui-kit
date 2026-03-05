/**
 * Sidebar — 220px left navigation panel.
 * Copy-pasteable example. Imports from reference/.
 */
import { T } from "../reference/tokens.js";
import { Icon } from "../reference/icons.js";
import { Avatar } from "../reference/components.jsx";

const PROJECTS = [
  { name: "AI-Powered Onboarding Case Study", color: "#6A6AE8" },
  { name: "Apiphani Design Collaboration", color: "#9B6FD4" },
];

export const Sidebar = ({ activeItem = "Home", onNavigate }) => {
  const navItems = [
    { icon: "home", label: "Home", id: "Home" },
    { icon: "check-circle", label: "My tasks", id: "Tasks" },
    { icon: "inbox", label: "Inbox", id: "Inbox", badge: 3 },
  ];
  const insightItems = [
    { icon: "chart-bar", label: "Reporting" },
    { icon: "squares-2x2", label: "Portfolios" },
    { icon: "flag", label: "Goals" },
  ];

  return (
    <div style={{
      width: 220, background: T.bgSidebar, height: "100%",
      display: "flex", flexDirection: "column",
      borderRight: `1px solid ${T.border}`, flexShrink: 0,
    }}>
      {/* Create button */}
      <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 6, background: T.accent,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, color: "#fff", fontWeight: 700,
        }}>+</div>
        <span style={{ color: T.text, fontSize: 14, fontWeight: 600 }}>Create</span>
      </div>

      {/* Nav items */}
      <div style={{ padding: "4px 8px" }}>
        {navItems.map(item => (
          <div key={item.id}
            onClick={() => onNavigate?.(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "6px 12px", borderRadius: 6, cursor: "pointer",
              background: activeItem === item.id ? T.bgHover : "transparent",
              color: activeItem === item.id ? T.text : T.textMuted,
              fontSize: 14, marginBottom: 1,
            }}>
            <div style={{ width: 18, display: "flex", justifyContent: "center" }}>
              <Icon name={item.icon} size={15} />
            </div>
            <span>{item.label}</span>
            {item.badge && (
              <span style={{
                marginLeft: "auto", background: T.accent, color: "#fff",
                fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 8,
              }}>{item.badge}</span>
            )}
          </div>
        ))}
      </div>

      {/* Insights section */}
      <div style={{ padding: "16px 16px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>Insights</span>
        <span style={{ color: T.textMuted, cursor: "pointer", fontSize: 14 }}>+</span>
      </div>
      <div style={{ padding: "0 8px" }}>
        {insightItems.map(item => (
          <div key={item.label} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "5px 12px", borderRadius: 6, color: T.textMuted, fontSize: 13,
          }}>
            <div style={{ width: 18, display: "flex", justifyContent: "center" }}>
              <Icon name={item.icon} size={15} />
            </div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Projects section */}
      <div style={{ padding: "16px 16px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>Projects</span>
        <span style={{ color: T.textMuted, cursor: "pointer", fontSize: 14 }}>+</span>
      </div>
      <div style={{ padding: "0 8px" }}>
        {PROJECTS.map((p, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "5px 12px", borderRadius: 6, color: T.textMuted, fontSize: 13,
          }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: p.color, flexShrink: 0 }} />
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {p.name.slice(0, 22)}...
            </span>
          </div>
        ))}
      </div>

      {/* Trial footer */}
      <div style={{ marginTop: "auto", padding: 16, borderTop: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{
            width: 16, height: 16, borderRadius: "50%",
            border: `2px solid ${T.textMuted}`, borderTopColor: T.green,
          }} />
          Advanced free trial · 5 days left
        </div>
        <button style={{
          width: "100%", background: T.accent, color: "#fff", border: "none",
          borderRadius: 6, padding: "7px 0", fontSize: 13, fontWeight: 500,
          cursor: "pointer", marginBottom: 8,
        }}>Add billing info</button>
        <div style={{ fontSize: 13, color: T.textMuted, display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <Icon name="envelope" size={14} style={{ marginRight: 6 }} /> Invite teammates
        </div>
      </div>
    </div>
  );
};
