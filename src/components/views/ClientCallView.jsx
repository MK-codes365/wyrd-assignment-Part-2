import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import { CLIENTS, MODULES, getClientById } from "../../data/studioData";
import { Alert, Card, EmptyState, StatusTag, TableRow, Tabs } from "../ds";

export default function ClientCallView({
  clientId,
  items,
  role,
  onSelectClient,
}) {
  const client = getClientById(clientId);
  const canSeeOps = role.id === "lead";

  const clientItems = items.filter(
    (item) => item.clientId === client.id && role.allowedModules.includes(item.module)
  );
  const waitingUs = clientItems.filter((item) => item.ballInCourt === "waiting_us");
  const waitingClient = clientItems.filter((item) => item.ballInCourt === "waiting_client");

  const visibleModules = MODULES.filter((m) => role.allowedModules.includes(m.id));
  const hiddenModuleLabels = MODULES.filter((m) => !role.allowedModules.includes(m.id)).map(
    (m) => m.label
  );
  const hiddenListText =
    hiddenModuleLabels.length > 2
      ? `${hiddenModuleLabels.slice(0, -1).join(", ")}, and ${hiddenModuleLabels[hiddenModuleLabels.length - 1]}`
      : hiddenModuleLabels.join(" and ");

  return (
    <div className="stack">
      <Tabs
        variant="pill"
        ariaLabel="Switch client"
        activeId={client.id}
        onChange={onSelectClient}
        tabs={CLIENTS.map((c) => ({ id: c.id, label: c.name }))}
      />

      {/* Above the fold: verbatim last message from the client */}
      <Card
        variant="client"
        title="Last thing the client said"
        subtitle={`${client.lastMessage.from} · ${client.contactRole}`}
        action={
          <div className="quote-meta">
            <StatusTag status="scheduled" label={client.lastMessage.channel} />
            <span>{client.lastMessage.when}</span>
          </div>
        }
      >
        <p className="quote-text">“{client.lastMessage.text}”</p>
      </Card>

      <Card>
        <dl className="client-facts">
          <div className="fact-item">
            <dt>Primary contact</dt>
            <dd>{client.contactName}</dd>
          </div>
          <div className="fact-item">
            <dt>Account owner</dt>
            <dd>{client.accountOwner}</dd>
          </div>
          <div className="fact-item">
            <dt>Next call</dt>
            <dd>{client.nextCall}</dd>
          </div>
          <div className="fact-item">
            <dt>{canSeeOps ? "Monthly retainer" : "Brands"}</dt>
            <dd>{canSeeOps ? client.retainerValue : client.brands}</dd>
          </div>
        </dl>
      </Card>

      {/* Obvious split: what we owe them vs what we need from them */}
      <div className="two-col">
        <Card
          title="Waiting on us"
          subtitle="Bring answers or updates to this call"
          variant="us"
          action={<StatusTag status="waiting_us" label={`${waitingUs.length} items`} />}
          flush
        >
          {waitingUs.length === 0 ? (
            <EmptyState
              icon={MessageSquareQuote}
              title="Nothing pending on us"
              description="Our team is caught up for this client."
            />
          ) : (
            waitingUs.map((item) => (
              <TableRow
                key={item.id}
                title={item.title}
                meta={`${item.id} · ${item.module.toUpperCase()} · ${item.owner}`}
                status={item.isOverdue ? "overdue" : undefined}
                rightValue={item.value}
                rightMeta={item.dueLabel}
                isOverdue={item.isOverdue}
              />
            ))
          )}
        </Card>

        <Card
          title="Waiting on client"
          subtitle="Ask for confirmation before hanging up"
          variant="client"
          action={<StatusTag status="waiting_client" label={`${waitingClient.length} items`} />}
          flush
        >
          {waitingClient.length === 0 ? (
            <EmptyState
              icon={MessageSquareQuote}
              title="Nothing waiting on client"
              description="No open approvals, files, or payments owed right now."
            />
          ) : (
            waitingClient.map((item) => (
              <TableRow
                key={item.id}
                title={item.title}
                meta={`${item.id} · ${item.module.toUpperCase()} · ${item.owner}`}
                status={item.isOverdue ? "overdue" : undefined}
                rightValue={item.value}
                rightMeta={item.dueLabel}
                isOverdue={item.isOverdue}
              />
            ))
          )}
        </Card>
      </div>

      {hiddenModuleLabels.length > 0 && (
        <Alert variant="warning" title="Role-scoped client view">
          <span className="inline-icon-text">
            <ShieldCheck size={14} />
            {hiddenListText} details are hidden in the{" "}
            <strong>Editor</strong> workspace. Switch to <strong>Producer</strong> in the sidebar to
            inspect the full 5-app brief.
          </span>
        </Alert>
      )}

      {/* Full breakdown across every accessible app */}
      {visibleModules.map((mod) => {
        const modItems = clientItems.filter((item) => item.module === mod.id);
        return (
          <Card key={mod.id} title={mod.label} subtitle={mod.description} flush>
            {modItems.length === 0 ? (
              <EmptyState
                title={`No open ${mod.label.toLowerCase()} items`}
                description={`Nothing linked to ${client.name} in ${mod.label}.`}
              />
            ) : (
              modItems.map((item) => (
                <TableRow
                  key={item.id}
                  title={item.title}
                  meta={`${item.id} · ${item.meta}`}
                  ballInCourt={item.ballInCourt}
                  status={item.status}
                  rightValue={item.value}
                  rightMeta={item.dueLabel}
                  isOverdue={item.isOverdue}
                />
              ))
            )}
          </Card>
        );
      })}
    </div>
  );
}
