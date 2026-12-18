import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Moon, PanelLeftOpen, PhoneCall, Plus, Search, Sun } from "lucide-react";
import { CLIENTS, ITEMS, ROLES, TODAY_LABEL, getModuleMeta } from "./data/studioData";
import { Button } from "./components/ds";
import Sidebar from "./components/layout/Sidebar";
import ItemDrawer from "./components/layout/ItemDrawer";
import QuickAddModal from "./components/layout/QuickAddModal";
import CommandPalette from "./components/layout/CommandPalette";
import Toast from "./components/layout/Toast";
import HomeView from "./components/views/HomeView";
import ClientCallView from "./components/views/ClientCallView";
import ModuleView from "./components/views/ModuleView";
import DesignSystemView from "./components/views/DesignSystemView";

const MODULE_PREFIX = {
  projects: "PRJ",
  clients: "CLI",
  finance: "FIN",
  hiring: "HIR",
  sales: "SLS",
};

const VALID_MODULES = new Set(["projects", "clients", "finance", "hiring", "sales"]);
const VALID_CLIENT_IDS = new Set(CLIENTS.map((c) => c.id));

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  if (!raw || raw === "home") return { view: "home", clientId: "sunrise" };
  if (raw === "design-system") return { view: "design-system", clientId: "sunrise" };
  if (raw.startsWith("clients/")) {
    const id = raw.slice("clients/".length);
    return {
      view: "client-call",
      clientId: VALID_CLIENT_IDS.has(id) ? id : "sunrise",
    };
  }
  if (VALID_MODULES.has(raw)) return { view: raw, clientId: "sunrise" };
  return { view: "home", clientId: "sunrise" };
}

function buildHash(view, clientId) {
  if (view === "client-call") return `#clients/${clientId}`;
  return `#${view}`;
}

function getInitialTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export default function App() {
  const initialRoute = useMemo(() => parseHash(), []);
  const [theme, setTheme] = useState(getInitialTheme);
  const [roleId, setRoleId] = useState("lead");
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [activeClientId, setActiveClientId] = useState(initialRoute.clientId);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Live workspace state so every button, note, check, and role switch works immediately.
  const [clients, setClients] = useState(CLIENTS);
  const [items, setItems] = useState(ITEMS);
  const [doneIds, setDoneIds] = useState(() => new Set());
  const [notesByItem, setNotesByItem] = useState(() => ({}));
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [quickAddMod, setQuickAddMod] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const role = ROLES.find((r) => r.id === roleId) || ROLES[0];
  const activeClient = clients.find((c) => c.id === activeClientId) || clients[0];
  const activeMod = getModuleMeta(activeView);
  const selectedItem = useMemo(
    () => (selectedItemId ? items.find((i) => i.id === selectedItemId) || null : null),
    [items, selectedItemId]
  );

  function showToast(message, onUndo = null) {
    clearTimeout(toastTimer.current);
    setToast({ message, onUndo });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("wyrd-one-theme", theme);
  }, [theme]);

  useEffect(() => {
    function handleHashChange() {
      const route = parseHash();
      if (VALID_MODULES.has(route.view) && !role.allowedModules.includes(route.view)) {
        setActiveView("home");
        return;
      }
      setActiveView(route.view);
      setActiveClientId(route.clientId);
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [role.allowedModules]);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        if (cmdOpen) setCmdOpen(false);
        else if (quickAddMod !== null) setQuickAddMod(null);
        else if (selectedItemId) setSelectedItemId(null);
        else if (sidebarOpen) setSidebarOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cmdOpen, quickAddMod, selectedItemId, sidebarOpen]);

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
      window.location.hash = buildHash("home", activeClientId);
    }
    if (selectedItem && !nextRole.allowedModules.includes(selectedItem.module)) {
      setSelectedItemId(null);
    }
    setSidebarOpen(false);
    showToast(`Switched to ${nextRole.name} (${nextRole.allowedModules.length} apps)`);
  }

  function handleNavigate(viewId) {
    setActiveView(viewId);
    window.location.hash = buildHash(viewId, activeClientId);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function handleOpenClientCall(clientId) {
    setActiveClientId(clientId);
    setSelectedItemId(null);
    setActiveView("client-call");
    window.location.hash = buildHash("client-call", clientId);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function handleSelectClientTab(clientId) {
    setActiveClientId(clientId);
    window.location.hash = buildHash("client-call", clientId);
  }

  function handleToggleDone(itemId) {
    const wasDone = doneIds.has(itemId);
    setDoneIds((prev) => {
      const next = new Set(prev);
      if (wasDone) next.delete(itemId);
      else next.add(itemId);
      return next;
    });
    showToast(wasDone ? "Item reopened" : "Marked done", () => {
      setDoneIds((prev) => {
        const next = new Set(prev);
        if (wasDone) next.add(itemId);
        else next.delete(itemId);
        return next;
      });
    });
  }

  function handleFlipBall(itemId, nextBall) {
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, ballInCourt: nextBall } : item))
    );
    showToast(
      nextBall === "waiting_us" ? "Moved to Waiting on us" : "Moved to Waiting on client"
    );
  }

  function handleAddNote(itemId, text) {
    const entry = {
      id: `note-${Date.now()}`,
      author: role.name,
      when: "Just now",
      text,
    };
    setNotesByItem((prev) => ({
      ...prev,
      [itemId]: [...(prev[itemId] || []), entry],
    }));
    showToast("Note added");
  }

  function handleCreateItem(data) {
    const prefix = MODULE_PREFIX[data.module] || "WRK";
    const nextNum = 600 + items.length;
    const newItem = {
      id: `${prefix}-${nextNum}`,
      module: data.module,
      clientId: data.clientId,
      title: data.title,
      meta: `Added by ${role.name}`,
      owner: data.owner,
      ballInCourt: data.ballInCourt,
      status: data.ballInCourt,
      value: data.value,
      dueLabel: data.dueLabel,
      isOverdue: false,
      attentionToday: true,
    };
    setItems((prev) => [newItem, ...prev]);
    showToast(`Added ${newItem.id} to ${getModuleMeta(data.module)?.label}`);
  }

  function handleUpdateLastMessage(clientId, message) {
    setClients((prev) =>
      prev.map((c) => (c.id === clientId ? { ...c, lastMessage: message } : c))
    );
    showToast("Updated last client message");
  }

  async function handleCopyNudge(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Client follow-up copied");
    } catch {
      showToast("Follow-up ready (clipboard blocked in browser)");
    }
  }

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
    subtitle = "Shared colours, type scale, spacing, and interactive components across all five apps";
  } else if (activeMod) {
    eyebrow = `App · ${activeMod.label}`;
    title = activeMod.label;
    subtitle = activeMod.description;
  }

  const activeItemsForCounts = useMemo(
    () => items.filter((i) => !doneIds.has(i.id)),
    [items, doneIds]
  );

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        role={role}
        roles={ROLES}
        items={activeItemsForCounts}
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onCloseMobile={() => setSidebarOpen(false)}
        onCollapseDesktop={() => setSidebarCollapsed(true)}
        onNavigate={handleNavigate}
        onOpenClientCall={() => handleOpenClientCall(activeClientId)}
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
            <Button variant="secondary" size="sm" onClick={() => setCmdOpen(true)}>
              <Search size={14} />
              <span>Jump</span>
              <span className="kbd-hint">⌘K</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setQuickAddMod(activeMod ? activeView : role.allowedModules[0])}
            >
              <Plus size={14} />
              <span>New item</span>
            </Button>
            {activeView !== "client-call" && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleOpenClientCall(clients[0].id)}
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
          <HomeView
            items={items}
            clients={clients}
            doneIds={doneIds}
            role={role}
            onOpenClientCall={handleOpenClientCall}
            onSelectItem={setSelectedItemId}
            onToggleDone={handleToggleDone}
          />
        )}

        {activeView === "client-call" && (
          <ClientCallView
            clientId={activeClientId}
            clients={clients}
            items={items}
            doneIds={doneIds}
            role={role}
            onSelectClient={handleSelectClientTab}
            onSelectItem={setSelectedItemId}
            onToggleDone={handleToggleDone}
            onUpdateLastMessage={handleUpdateLastMessage}
            onCopyNudge={handleCopyNudge}
          />
        )}

        {activeView === "design-system" && <DesignSystemView theme={theme} />}

        {activeMod && (
          <ModuleView
            key={activeView}
            moduleId={activeView}
            clients={clients}
            items={items}
            doneIds={doneIds}
            onOpenClientCall={handleOpenClientCall}
            onSelectItem={setSelectedItemId}
            onToggleDone={handleToggleDone}
            onOpenNewItem={(modId) => setQuickAddMod(modId)}
          />
        )}
      </main>

      <ItemDrawer
        item={selectedItem}
        notes={selectedItem ? notesByItem[selectedItem.id] || [] : []}
        isDone={selectedItem ? doneIds.has(selectedItem.id) : false}
        onClose={() => setSelectedItemId(null)}
        onToggleDone={handleToggleDone}
        onFlipBall={handleFlipBall}
        onAddNote={handleAddNote}
        onOpenClientCall={handleOpenClientCall}
      />

      <QuickAddModal
        key={quickAddMod || "closed"}
        isOpen={quickAddMod !== null}
        role={role}
        defaultModule={quickAddMod}
        onClose={() => setQuickAddMod(null)}
        onCreate={handleCreateItem}
      />

      <CommandPalette
        isOpen={cmdOpen}
        role={role}
        theme={theme}
        clients={clients}
        onClose={() => setCmdOpen(false)}
        onNavigate={handleNavigate}
        onOpenClientCall={handleOpenClientCall}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onSwitchRole={handleRoleChange}
        onOpenNewItem={() => setQuickAddMod(activeMod ? activeView : role.allowedModules[0])}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
