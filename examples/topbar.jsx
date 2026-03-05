/**
 * TopBar — 48px application header.
 * Copy-pasteable example. Imports from reference/.
 */
import { T } from "../reference/tokens.js";
import { Icon } from "../reference/icons.js";
import { Avatar } from "../reference/components.jsx";

export const TopBar = () => (
  <div style={{
    height: 48, background: T.bg,
    borderBottom: `1px solid ${T.border}`,
    display: "flex", alignItems: "center", padding: "0 16px", gap: 12,
    flexShrink: 0,
  }}>
    {/* Menu icon */}
    <Icon name="menu" size={20} style={{ color: T.textMuted, cursor: "pointer" }} />

    {/* Search bar */}
    <div style={{ flex: 1, maxWidth: 400 }}>
      <div style={{
        background: T.bgInput, borderRadius: 6, padding: "6px 12px",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <Icon name="search" size={14} style={{ color: T.textMuted }} />
        <span style={{ color: T.textPlaceholder, fontSize: 13 }}>Search</span>
      </div>
    </div>

    {/* Right actions */}
    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ color: T.textMuted, fontSize: 16, cursor: "pointer" }}>?</span>
      <span style={{ color: T.textMuted, fontSize: 16, cursor: "pointer" }}>+</span>
      <Avatar user="marcus" size={28} />
    </div>
  </div>
);
