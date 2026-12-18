import { useState } from "react";
import { PhoneCall, RotateCcw, Search } from "lucide-react";
import { CLIENTS, MODULES, getClientById } from "../../data/studioData";
import { Alert, Button, Card, EmptyState, Input, TableRow, Tabs } from "../ds";

export default function HomeView({ items, role, onOpenClientCall }) {
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [search, setSearch] = useState("");

  const allowedItems = items.filter((item) => role.allowedModules.includes(item.module));
  const attentionItems = allowedItems.filter((item) => item.attentionToday);

  const waitingUsCount = attentionItems.filter((i) => i.ballInCourt === "waiting_us").length;
  const waitingClientCount = attentionItems.filter((i) => i.ballInCourt === "waiting_client").length;
  const overdueCount = attentionItems.filter((i) => i.isOverdue).length;

  const upcomingClient = CLIENTS.find((c) => c.isUpcomingSoon) || CLIENTS[0];
  const allowedModules = MODULES.filter((m) => role.allowedModules.includes(m.id));

  const query = search.trim().toLowerCase();
  const visibleItems = attentionItems.filter((item) => {
    if (ownerFilter !== "all" && item.ballInCourt !== ownerFilter) return false;
    if (moduleFilter !== "all" && item.module !== moduleFilter) return false;
    if (query) {
      const client = getClientById(item.clientId);
      const text = `${item.id} ${item.title} ${item.meta} ${item.owner} ${client.name}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  function resetFilters() {
    setOwnerFilter("all");
    setModuleFilter("all");
    setSearch("");
  }

  return (
    <div className="stack">
      <Alert
        variant="info"
        title={`Call in 10 min · ${upcomingClient.name} (${upcomingClient.contactName})`}
        action={
          <Button variant="primary" size="sm" onClick={() => onOpenClientCall(upcomingClient.id)}>
            <PhoneCall size={14} />
            <span>Open call brief</span>
          </Button>
        }
      >
        Last said ({upcomingClient.lastMessage.channel}, {upcomingClient.lastMessage.when}): “
        {upcomingClient.lastMessage.text}”
      </Alert>

      {role.id === "editor" && (
        <Alert variant="warning" title="Focused workspace: 2 of 5 apps">
          Signed in as <strong>{role.name} (Editor)</strong> — showing only{" "}
          <strong>Projects</strong> and <strong>Clients</strong>. Finance, Hiring, and Sales are
          hidden from navigation and your Home feed.
        </Alert>
      )}

      <div className="kpi-grid">
        <Card title="Waiting on us" variant="us">
          <div className="kpi-num is-us">{waitingUsCount}</div>
          <p className="kpi-desc">Action needed from our studio today</p>
        </Card>
        <Card title="Waiting on client" variant="client">
          <div className="kpi-num is-client">{waitingClientCount}</div>
          <p className="kpi-desc">Pending approvals, specs, or payment</p>
        </Card>
        <Card title="Overdue" variant="danger">
          <div className="kpi-num is-danger">{overdueCount}</div>
          <p className="kpi-desc">Past deadline — address first</p>
        </Card>
      </div>

      <div className="controls-bar">
        <Tabs
          ariaLabel="Filter by who needs to act"
          activeId={ownerFilter}
          onChange={setOwnerFilter}
          tabs={[
            { id: "all", label: "All attention", count: attentionItems.length },
            { id: "waiting_us", label: "Waiting on us", count: waitingUsCount },
            { id: "waiting_client", label: "Waiting on client", count: waitingClientCount },
          ]}
        />

        <div className="controls-search">
          <Input
            id="home-search"
            icon={Search}
            placeholder="Search across your apps..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
      </div>

      <Tabs
        variant="underline"
        ariaLabel="Filter by app"
        activeId={moduleFilter}
        onChange={setModuleFilter}
        tabs={[
          { id: "all", label: "All apps", count: attentionItems.length },
          ...allowedModules.map((mod) => ({
            id: mod.id,
            label: mod.label,
            count: attentionItems.filter((i) => i.module === mod.id).length,
          })),
        ]}
      />

      <Card
        title="Needs attention today"
        subtitle="Click any row to open that client's call brief"
        flush
      >
        {visibleItems.length === 0 ? (
          <EmptyState
            title="No matching items"
            description="Nothing in today's attention queue matches those filters."
            action={
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                <RotateCcw size={13} />
                <span>Reset filters</span>
              </Button>
            }
          />
        ) : (
          visibleItems.map((item) => {
            const client = getClientById(item.clientId);
            return (
              <TableRow
                key={item.id}
                title={item.title}
                meta={`${item.id} · ${client.name} · ${item.owner}`}
                appLabel={item.module}
                ballInCourt={item.ballInCourt}
                status={item.isOverdue ? "overdue" : undefined}
                rightValue={item.value}
                rightMeta={item.dueLabel}
                isOverdue={item.isOverdue}
                onClick={() => onOpenClientCall(item.clientId)}
              />
            );
          })
        )}
      </Card>
    </div>
  );
}
