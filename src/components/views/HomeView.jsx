import { useState } from "react";
import { PhoneCall, RotateCcw, Search } from "lucide-react";
import { MODULES } from "../../data/studioData";
import { Alert, Button, Card, EmptyState, Input, TableRow, Tabs } from "../ds";

export default function HomeView({
  items,
  clients,
  doneIds,
  role,
  onOpenClientCall,
  onSelectItem,
  onToggleDone,
}) {
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [search, setSearch] = useState("");

  const allowedItems = items.filter((item) => role.allowedModules.includes(item.module));
  const attentionItems = allowedItems.filter((item) => item.attentionToday);

  const activeAttention = attentionItems.filter((i) => !doneIds.has(i.id));
  const waitingUsCount = activeAttention.filter((i) => i.ballInCourt === "waiting_us").length;
  const waitingClientCount = activeAttention.filter((i) => i.ballInCourt === "waiting_client").length;
  const overdueCount = activeAttention.filter((i) => i.isOverdue).length;

  const upcomingClient = clients.find((c) => c.isUpcomingSoon) || clients[0];
  const allowedModules = MODULES.filter((m) => role.allowedModules.includes(m.id));
  const clientMap = new Map(clients.map((c) => [c.id, c]));

  const query = search.trim().toLowerCase();
  const visibleItems = attentionItems.filter((item) => {
    if (overdueOnly && (!item.isOverdue || doneIds.has(item.id))) return false;
    if (ownerFilter !== "all" && item.ballInCourt !== ownerFilter) return false;
    if (moduleFilter !== "all" && item.module !== moduleFilter) return false;
    if (query) {
      const client = clientMap.get(item.clientId);
      const text = `${item.id} ${item.title} ${item.meta} ${item.owner} ${client?.name || ""}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  function resetFilters() {
    setOwnerFilter("all");
    setModuleFilter("all");
    setOverdueOnly(false);
    setSearch("");
  }

  function handleKpiClick(kind) {
    if (kind === "overdue") {
      setOverdueOnly((prev) => !prev);
      setOwnerFilter("all");
    } else {
      setOverdueOnly(false);
      setOwnerFilter((prev) => (prev === kind ? "all" : kind));
    }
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
        <Card
          title="Waiting on us"
          variant="us"
          isActive={ownerFilter === "waiting_us" && !overdueOnly}
          onClick={() => handleKpiClick("waiting_us")}
        >
          <div className="kpi-num is-us">{waitingUsCount}</div>
          <p className="kpi-desc">Action needed from our studio today</p>
          <span className="kpi-hint">
            {ownerFilter === "waiting_us" ? "Filtering · click to clear" : "Click to filter →"}
          </span>
        </Card>

        <Card
          title="Waiting on client"
          variant="client"
          isActive={ownerFilter === "waiting_client" && !overdueOnly}
          onClick={() => handleKpiClick("waiting_client")}
        >
          <div className="kpi-num is-client">{waitingClientCount}</div>
          <p className="kpi-desc">Pending approvals, specs, or payment</p>
          <span className="kpi-hint">
            {ownerFilter === "waiting_client" ? "Filtering · click to clear" : "Click to filter →"}
          </span>
        </Card>

        <Card
          title="Overdue"
          variant="danger"
          isActive={overdueOnly}
          onClick={() => handleKpiClick("overdue")}
        >
          <div className="kpi-num is-danger">{overdueCount}</div>
          <p className="kpi-desc">Past deadline — address first</p>
          <span className="kpi-hint">
            {overdueOnly ? "Filtering · click to clear" : "Click to filter →"}
          </span>
        </Card>
      </div>

      <div className="controls-bar">
        <Tabs
          ariaLabel="Filter by who needs to act"
          activeId={overdueOnly ? "all" : ownerFilter}
          onChange={(id) => {
            setOverdueOnly(false);
            setOwnerFilter(id);
          }}
          tabs={[
            { id: "all", label: "All attention", count: activeAttention.length },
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
          { id: "all", label: "All apps", count: activeAttention.length },
          ...allowedModules.map((mod) => ({
            id: mod.id,
            label: mod.label,
            count: activeAttention.filter((i) => i.module === mod.id).length,
          })),
        ]}
      />

      <Card
        title="Needs attention today"
        subtitle="Check items off as you handle them, or click any row for details and notes"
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
            const client = clientMap.get(item.clientId);
            const isDone = doneIds.has(item.id);
            return (
              <TableRow
                key={item.id}
                title={item.title}
                meta={`${item.id} · ${client?.name || ""} · ${item.owner}`}
                appLabel={item.module}
                ballInCourt={isDone ? undefined : item.ballInCourt}
                status={isDone ? "approved" : item.isOverdue ? "overdue" : undefined}
                statusLabel={isDone ? "Done" : undefined}
                rightValue={item.value}
                rightMeta={isDone ? "Completed" : item.dueLabel}
                isOverdue={!isDone && item.isOverdue}
                checked={isDone}
                onToggleCheck={() => onToggleDone(item.id)}
                onClick={() => onSelectItem(item.id)}
              />
            );
          })
        )}
      </Card>
    </div>
  );
}
