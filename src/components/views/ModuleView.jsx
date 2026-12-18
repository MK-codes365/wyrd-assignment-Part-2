import { useState } from "react";
import { PhoneCall, RotateCcw, Search } from "lucide-react";
import { CLIENTS, getClientById, getModuleMeta } from "../../data/studioData";
import { Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from "../ds";

export default function ModuleView({ moduleId, items, onOpenClientCall }) {
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [search, setSearch] = useState("");

  const meta = getModuleMeta(moduleId);
  const modItems = items.filter((item) => item.module === moduleId);
  const query = search.trim().toLowerCase();

  const filtered = modItems.filter((item) => {
    if (ownerFilter !== "all" && item.ballInCourt !== ownerFilter) return false;
    if (query) {
      const client = getClientById(item.clientId);
      const text = `${item.id} ${item.title} ${item.meta} ${item.owner} ${client.name}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });

  if (moduleId === "clients") {
    return (
      <div className="stack">
        <Card
          title="Active client accounts"
          subtitle="Open any client to view their last message and full brief before a call"
          flush
        >
          {CLIENTS.map((client) => {
            const cItems = items.filter((i) => i.clientId === client.id && i.attentionToday);
            const waitingUs = cItems.filter((i) => i.ballInCourt === "waiting_us").length;
            const waitingClient = cItems.filter((i) => i.ballInCourt === "waiting_client").length;

            return (
              <TableRow
                key={client.id}
                title={client.name}
                meta={`${client.contactName} (${client.contactRole}) · Last said: “${client.lastMessage.text.slice(0, 72)}...”`}
                status={waitingClient > 0 ? "waiting_client" : "waiting_us"}
                statusLabel={waitingClient > 0 ? `${waitingClient} on client` : `${waitingUs} on us`}
                rightValue={client.nextCall}
                rightMeta={`${waitingUs} on us`}
                onClick={() => onOpenClientCall(client.id)}
              />
            );
          })}
        </Card>

        <Card
          title="Open client follow-ups"
          subtitle="Communication items tracked under Clients"
          flush
        >
          {modItems.map((item) => {
            const client = getClientById(item.clientId);
            return (
              <TableRow
                key={item.id}
                title={item.title}
                meta={`${item.id} · ${client.name} · ${item.meta}`}
                ballInCourt={item.ballInCourt}
                status={item.status}
                rightValue={item.value}
                rightMeta={item.dueLabel}
                isOverdue={item.isOverdue}
                onClick={() => onOpenClientCall(item.clientId)}
              />
            );
          })}
        </Card>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="controls-bar">
        <Tabs
          ariaLabel="Filter by ball in court"
          activeId={ownerFilter}
          onChange={setOwnerFilter}
          tabs={[
            { id: "all", label: "All", count: modItems.length },
            {
              id: "waiting_us",
              label: "Waiting on us",
              count: modItems.filter((i) => i.ballInCourt === "waiting_us").length,
            },
            {
              id: "waiting_client",
              label: "Waiting on client",
              count: modItems.filter((i) => i.ballInCourt === "waiting_client").length,
            },
          ]}
        />

        <div className="controls-search">
          <Input
            id={`${moduleId}-search`}
            icon={Search}
            placeholder={`Search ${meta?.label.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
      </div>

      <Card
        title={`${meta?.label} queue`}
        subtitle={meta?.description}
        action={
          <StatusTag
            status="open"
            label={`${filtered.length} of ${modItems.length}`}
          />
        }
        flush
      >
        {filtered.length === 0 ? (
          <EmptyState
            title="No items found"
            description="Adjust your search or status filter."
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setOwnerFilter("all");
                  setSearch("");
                }}
              >
                <RotateCcw size={13} />
                <span>Clear filters</span>
              </Button>
            }
          />
        ) : (
          filtered.map((item) => {
            const client = getClientById(item.clientId);
            return (
              <TableRow
                key={item.id}
                title={item.title}
                meta={`${item.id} · ${client.name} · ${item.meta}`}
                ballInCourt={item.ballInCourt}
                status={item.status}
                rightValue={item.value}
                rightMeta={item.dueLabel}
                isOverdue={item.isOverdue}
                onClick={() => onOpenClientCall(item.clientId)}
              />
            );
          })
        )}
      </Card>

      <div>
        <Button variant="ghost" size="sm" onClick={() => onOpenClientCall(CLIENTS[0].id)}>
          <PhoneCall size={14} />
          <span>Jump to upcoming call brief ({CLIENTS[0].name})</span>
        </Button>
      </div>
    </div>
  );
}
