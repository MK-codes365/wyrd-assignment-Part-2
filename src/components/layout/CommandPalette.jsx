import { useState } from "react";
import {
  FolderKanban,
  Home,
  Moon,
  Palette,
  PhoneCall,
  Plus,
  Receipt,
  Search,
  Sun,
  TrendingUp,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { MODULES } from "../../data/studioData";
import { EmptyState } from "../ds";

const MODULE_ICONS = {
  projects: FolderKanban,
  clients: Users,
  finance: Receipt,
  hiring: UserPlus,
  sales: TrendingUp,
};

export default function CommandPalette({
  isOpen,
  role,
  theme,
  clients,
  onClose,
  onNavigate,
  onOpenClientCall,
  onToggleTheme,
  onSwitchRole,
  onOpenNewItem,
}) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const actions = [
    { id: "home", group: "Go to", label: "Home", Icon: Home, run: () => onNavigate("home") },
    ...MODULES.filter((m) => role.allowedModules.includes(m.id)).map((mod) => ({
      id: `mod-${mod.id}`,
      group: "App",
      label: mod.label,
      Icon: MODULE_ICONS[mod.id] || Home,
      run: () => onNavigate(mod.id),
    })),
    ...clients.map((c) => ({
      id: `call-${c.id}`,
      group: "Call brief",
      label: `${c.name} (${c.nextCall})`,
      Icon: PhoneCall,
      run: () => onOpenClientCall(c.id),
    })),
    {
      id: "ds",
      group: "Go to",
      label: "Design System",
      Icon: Palette,
      run: () => onNavigate("design-system"),
    },
    {
      id: "new",
      group: "Action",
      label: "Create new action item",
      Icon: Plus,
      run: onOpenNewItem,
    },
    {
      id: "theme",
      group: "Action",
      label: `Switch to ${theme === "dark" ? "Light" : "Dark"} theme`,
      Icon: theme === "dark" ? Sun : Moon,
      run: onToggleTheme,
    },
    {
      id: "role",
      group: "Action",
      label: `Switch role to ${role.id === "lead" ? "Editor (2 apps)" : "Producer (All 5 apps)"}`,
      Icon: UserCog,
      run: () => onSwitchRole(role.id === "lead" ? "editor" : "lead"),
    },
  ];

  const q = query.trim().toLowerCase();
  const matches = q
    ? actions.filter(
        (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
      )
    : actions;

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <div className="cmd-dialog" role="dialog" aria-modal="true" aria-label="Quick command palette">
        <div className="cmd-input-row">
          <Search size={17} style={{ color: "var(--text-muted)" }} />
          <input
            className="cmd-input"
            placeholder="Jump to an app, client call, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <span className="kbd-hint">Esc</span>
        </div>

        <div className="cmd-list">
          {matches.length === 0 ? (
            <EmptyState title="No matching commands" description="Try typing a client or app name." />
          ) : (
            matches.map((action) => {
              const Icon = action.Icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    action.run();
                    setQuery("");
                    onClose();
                  }}
                >
                  <span className="cmd-item-left">
                    <Icon size={15} />
                    <span>{action.label}</span>
                  </span>
                  <span className="cmd-group-tag">{action.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
