import {
  Briefcase,
  FolderKanban,
  Home,
  Palette,
  PanelLeftClose,
  PhoneCall,
  Receipt,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { MODULES } from "../../data/studioData";
import { Button } from "../ds";

const MODULE_ICONS = {
  projects: FolderKanban,
  clients: Users,
  finance: Receipt,
  hiring: UserPlus,
  sales: TrendingUp,
};

export default function Sidebar({
  activeView,
  role,
  roles,
  items,
  isOpen,
  isCollapsed,
  onCloseMobile,
  onCollapseDesktop,
  onNavigate,
  onOpenClientCall,
  onRoleChange,
}) {
  const visibleModules = MODULES.filter((m) => role.allowedModules.includes(m.id));

  function getAttentionCount(moduleId) {
    return items.filter((item) => item.module === moduleId && item.attentionToday).length;
  }

  const totalAttention = items.filter(
    (item) => role.allowedModules.includes(item.module) && item.attentionToday
  ).length;

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onCloseMobile} />}

      <aside
        className={`sidebar ${isOpen ? "is-open" : ""} ${isCollapsed ? "is-collapsed" : ""}`}
        aria-label="Unified workspace navigation"
      >
        <div className="sidebar-top">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>Wyrd One</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="desktop-only"
            aria-label="Close sidebar"
            title="Close sidebar"
            onClick={onCollapseDesktop}
          >
            <PanelLeftClose size={15} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="mobile-only"
            aria-label="Close navigation"
            onClick={onCloseMobile}
          >
            <X size={15} />
          </Button>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-section-label">Workspace</p>
          <button
            type="button"
            className={`nav-btn ${activeView === "home" ? "is-active" : ""}`}
            onClick={() => onNavigate("home")}
          >
            <span className="nav-main">
              <Home size={15} />
              <span>Home</span>
            </span>
            <span className="nav-count">{totalAttention}</span>
          </button>
          <button
            type="button"
            className={`nav-btn ${activeView === "client-call" ? "is-active" : ""}`}
            onClick={() => onOpenClientCall()}
          >
            <span className="nav-main">
              <PhoneCall size={15} />
              <span>Before the client call</span>
            </span>
            <span className="nav-count">10m</span>
          </button>

          <p className="nav-section-label">
            Apps ({visibleModules.length} of {MODULES.length})
          </p>
          {visibleModules.map((mod) => {
            const Icon = MODULE_ICONS[mod.id] || Briefcase;
            const active = activeView === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                className={`nav-btn ${active ? "is-active" : ""}`}
                onClick={() => onNavigate(mod.id)}
              >
                <span className="nav-main">
                  <Icon size={15} />
                  <span>{mod.label}</span>
                </span>
                <span className="nav-count">{getAttentionCount(mod.id)}</span>
              </button>
            );
          })}

          <p className="nav-section-label">Foundation</p>
          <button
            type="button"
            className={`nav-btn ${activeView === "design-system" ? "is-active" : ""}`}
            onClick={() => onNavigate("design-system")}
          >
            <span className="nav-main">
              <Palette size={15} />
              <span>Design System</span>
            </span>
          </button>
        </nav>

        <div className="role-box">
          <span className="role-heading">Preview role</span>
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`role-btn ${role.id === r.id ? "is-active" : ""}`}
              aria-pressed={role.id === r.id}
              onClick={() => onRoleChange(r.id)}
            >
              <span className="role-avatar">{r.initials}</span>
              <div>
                <div className="role-name">{r.name}</div>
                <div className="role-sub">{r.title}</div>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}
