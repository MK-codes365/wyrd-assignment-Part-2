import { useEffect, useState } from "react";
import { Menu, Moon, PanelLeftOpen, PhoneCall, Sun } from "lucide-react";
import { CLIENTS, ITEMS, ROLES, TODAY_LABEL, getClientById, getModuleMeta } from "./data/studioData";
import { Button } from "./components/ds";
import Sidebar from "./components/layout/Sidebar";
import HomeView from "./components/views/HomeView";
import ClientCallView from "./components/views/ClientCallView";
import ModuleView from "./components/views/ModuleView";
import DesignSystemView from "./components/views/DesignSystemView";

function getInitialTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [roleId, setRoleId] = useState("lead");
  const [activeView, setActiveView] = useState("home");
  const [activeClientId, setActiveClientId] = useState("sunrise");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const role = ROLES.find((r) => r.id === roleId) || ROLES[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("wyrd-one-theme", theme);
  }, [theme]);

  // If switching to Editor removes access to the active app, bounce cleanly to Home.
  function handleRoleChange(nextRoleId) {
    const nextRole = ROLES.find((r) => r.id === nextRoleId) || ROLES[0];
    setRoleId(nextRole.id);
    if (
      activeView !== "home" &&
      activeView !== "client-call" &&
      activeView !== "design-system" &&
      !nextRole.allowedModules.includes(activeView)
    ) {
      setActiveView("home");
    }
    setSidebarOpen(false);
  }

  function handleNavigate(viewId) {
    setActiveView(viewId);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function handleOpenClientCall(clientId) {
    setActiveClientId(clientId);
    setActiveView("client-call");
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const activeClient = getClientById(activeClientId);
  const activeMod = getModuleMeta(activeView);

  let eyebrow = `Workspace · ${TODAY_LABEL}`;
  let title = "Home";
  let subtitle = `What needs ${role.name.split(" ")[0]}'s attention today across ${role.allowedModules.length} apps`;

  if (activeView === "client-call") {
    eyebrow = `Before the client call · ${activeClient.nextCall}`;
    title = activeClient.name;
    subtitle = `${activeClient.brands} · ${activeClient.contactName} (${activeClient.contactRole})`;
  } else if (activeView === "design-system") {
    eyebrow = "Foundation · 8 core components";
    title = "Design System";
    subtitle = "Shared colours, type scale, spacing, and components used across all five apps";
  } else if (activeMod) {
    eyebrow = `App · ${activeMod.label}`;
    title = activeMod.label;
    subtitle = activeMod.description;
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        role={role}
        roles={ROLES}
        items={ITEMS}
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onCloseMobile={() => setSidebarOpen(false)}
        onCollapseDesktop={() => setSidebarCollapsed(true)}
        onNavigate={handleNavigate}
        onRoleChange={handleRoleChange}
      />

      <main className="main">
        <header className="page-head">
          <div>
            <div className="eyebrow-row">
              {sidebarCollapsed && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="desktop-only"
                  onClick={() => setSidebarCollapsed(false)}
                >
                  <PanelLeftOpen size={14} />
                  <span>Sidebar</span>
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                className="mobile-only"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={15} />
                <span>Menu</span>
              </Button>
              <p className="eyebrow">{eyebrow}</p>
            </div>
            <h1>{title}</h1>
            <p className="page-sub">{subtitle}</p>
          </div>

          <div className="head-actions">
            {activeView !== "client-call" && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleOpenClientCall(CLIENTS[0].id)}
              >
                <PhoneCall size={14} />
                <span>Call in 10 min</span>
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              aria-label="Toggle color theme"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </Button>
          </div>
        </header>

        {activeView === "home" && (
          <HomeView items={ITEMS} role={role} onOpenClientCall={handleOpenClientCall} />
        )}

        {activeView === "client-call" && (
          <ClientCallView
            clientId={activeClientId}
            items={ITEMS}
            role={role}
            onSelectClient={setActiveClientId}
          />
        )}

        {activeView === "design-system" && <DesignSystemView />}

        {activeMod && (
          <ModuleView
            key={activeView}
            moduleId={activeView}
            items={ITEMS}
            onOpenClientCall={handleOpenClientCall}
          />
        )}
      </main>
    </div>
  );
}
