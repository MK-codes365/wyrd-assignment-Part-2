import { useState } from "react";
import { Check, Copy, MessageSquarePlus, MessageSquareQuote, ShieldCheck } from "lucide-react";
import { MODULES } from "../../data/studioData";
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from "../ds";

export default function ClientCallView({
  clientId,
  clients,
  items,
  doneIds,
  role,
  onSelectClient,
  onSelectItem,
  onToggleDone,
  onUpdateLastMessage,
  onCopyNudge,
}) {
  const client = clients.find((c) => c.id === clientId) || clients[0];
  const canSeeOps = role.id === "lead";

  const [editingMsg, setEditingMsg] = useState(false);
  const [draftMsg, setDraftMsg] = useState("");
  const [draftChannel, setDraftChannel] = useState("Call notes");
  const [copiedAgenda, setCopiedAgenda] = useState(false);

  const clientItems = items.filter(
    (item) => item.clientId === client.id && role.allowedModules.includes(item.module)
  );
  const waitingUs = clientItems.filter((item) => item.ballInCourt === "waiting_us");
  const waitingClient = clientItems.filter((item) => item.ballInCourt === "waiting_client");

  const doneCount = clientItems.filter((item) => doneIds.has(item.id)).length;
  const pct = clientItems.length ? Math.round((doneCount / clientItems.length) * 100) : 0;

  const visibleModules = MODULES.filter((m) => role.allowedModules.includes(m.id));
  const hiddenModuleLabels = MODULES.filter((m) => !role.allowedModules.includes(m.id)).map(
    (m) => m.label
  );
  const hiddenListText =
    hiddenModuleLabels.length > 2
      ? `${hiddenModuleLabels.slice(0, -1).join(", ")}, and ${hiddenModuleLabels[hiddenModuleLabels.length - 1]}`
      : hiddenModuleLabels.join(" and ");

  function handleSaveMessage(e) {
    e.preventDefault();
    if (!draftMsg.trim()) return;
    onUpdateLastMessage(client.id, {
      from: client.contactName,
      channel: draftChannel,
      when: "Just now",
      text: draftMsg.trim(),
    });
    setDraftMsg("");
    setEditingMsg(false);
  }

  async function handleCopyFollowUp() {
    const pendingClient = waitingClient.filter((i) => !doneIds.has(i.id));
    const lines =
      pendingClient.length > 0
        ? pendingClient.map((i) => `• ${i.title} (${i.dueLabel})`).join("\n")
        : "• Nothing pending from your side today!";
    const message = `Hi ${client.contactName.split(" ")[0]}, quick recap before/after our call:\n\nPending from your side:\n${lines}`;
    await onCopyNudge(message);
    setCopiedAgenda(true);
    setTimeout(() => setCopiedAgenda(false), 1800);
  }

  return (
    <div className="stack">
      <Tabs
        variant="pill"
        ariaLabel="Switch client"
        activeId={client.id}
        onChange={(id) => {
          setEditingMsg(false);
          onSelectClient(id);
        }}
        tabs={clients.map((c) => ({ id: c.id, label: c.name }))}
      />

      {/* Above the fold: verbatim last message from the client + inline update */}
      <Card
        variant="client"
        title="Last thing the client said"
        subtitle={`${client.lastMessage.from} · ${client.contactRole}`}
        action={
          <div className="quote-meta">
            <StatusTag status="scheduled" label={client.lastMessage.channel} />
            <span>{client.lastMessage.when}</span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setEditingMsg((prev) => !prev);
                setDraftMsg("");
              }}
            >
              <MessageSquarePlus size={13} />
              <span>{editingMsg ? "Cancel" : "Log reply"}</span>
            </Button>
          </div>
        }
      >
        <p className="quote-text">“{client.lastMessage.text}”</p>

        {editingMsg && (
          <form className="msg-editor" onSubmit={handleSaveMessage}>
            <Input
              as="textarea"
              id="log-client-msg"
              rows={3}
              placeholder="Paste the client's latest email, Slack, WhatsApp, or call note..."
              value={draftMsg}
              onChange={(e) => setDraftMsg(e.target.value)}
              autoFocus
            />
            <div className="demo-wrap">
              <Input
                as="select"
                id="log-client-channel"
                className="msg-channel-select"
                value={draftChannel}
                onChange={(e) => setDraftChannel(e.target.value)}
                aria-label="Channel"
              >
                <option value="Call notes">Call notes</option>
                <option value="Email">Email</option>
                <option value="Slack">Slack</option>
                <option value="WhatsApp">WhatsApp</option>
              </Input>
              <Button type="submit" variant="primary" size="sm" disabled={!draftMsg.trim()}>
                Save as latest
              </Button>
            </div>
          </form>
        )}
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

        <div className="call-progress-section">
          <div className="progress-row">
            <span>
              Call prep progress: {doneCount} of {clientItems.length} items cleared
            </span>
            <Button variant="secondary" size="sm" onClick={handleCopyFollowUp}>
              {copiedAgenda ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedAgenda ? "Copied nudge!" : "Copy client follow-up"}</span>
            </Button>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </Card>

      {/* Obvious split: what we owe them vs what we need from them */}
      <div className="two-col">
        <Card
          title="Waiting on us"
          subtitle="Bring answers or updates to this call"
          variant="us"
          action={
            <StatusTag
              status="waiting_us"
              label={`${waitingUs.filter((i) => !doneIds.has(i.id)).length} open`}
            />
          }
          flush
        >
          {waitingUs.length === 0 ? (
            <EmptyState
              icon={MessageSquareQuote}
              title="Nothing pending on us"
              description="Our team is caught up for this client."
            />
          ) : (
            waitingUs.map((item) => {
              const isDone = doneIds.has(item.id);
              return (
                <TableRow
                  key={item.id}
                  title={item.title}
                  meta={`${item.id} · ${item.module.toUpperCase()} · ${item.owner}`}
                  status={isDone ? "approved" : item.isOverdue ? "overdue" : undefined}
                  statusLabel={isDone ? "Done" : undefined}
                  rightValue={item.value}
                  rightMeta={isDone ? "Cleared" : item.dueLabel}
                  isOverdue={!isDone && item.isOverdue}
                  checked={isDone}
                  onToggleCheck={() => onToggleDone(item.id)}
                  onClick={() => onSelectItem(item.id)}
                />
              );
            })
          )}
        </Card>

        <Card
          title="Waiting on client"
          subtitle="Ask for confirmation before hanging up"
          variant="client"
          action={
            <StatusTag
              status="waiting_client"
              label={`${waitingClient.filter((i) => !doneIds.has(i.id)).length} open`}
            />
          }
          flush
        >
          {waitingClient.length === 0 ? (
            <EmptyState
              icon={MessageSquareQuote}
              title="Nothing waiting on client"
              description="No open approvals, files, or payments owed right now."
            />
          ) : (
            waitingClient.map((item) => {
              const isDone = doneIds.has(item.id);
              return (
                <TableRow
                  key={item.id}
                  title={item.title}
                  meta={`${item.id} · ${item.module.toUpperCase()} · ${item.owner}`}
                  status={isDone ? "approved" : item.isOverdue ? "overdue" : undefined}
                  statusLabel={isDone ? "Done" : undefined}
                  rightValue={item.value}
                  rightMeta={isDone ? "Cleared" : item.dueLabel}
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
              modItems.map((item) => {
                const isDone = doneIds.has(item.id);
                return (
                  <TableRow
                    key={item.id}
                    title={item.title}
                    meta={`${item.id} · ${item.meta}`}
                    ballInCourt={isDone ? undefined : item.ballInCourt}
                    status={isDone ? "approved" : item.status}
                    statusLabel={isDone ? "Done" : undefined}
                    rightValue={item.value}
                    rightMeta={isDone ? "Cleared" : item.dueLabel}
                    isOverdue={!isDone && item.isOverdue}
                    checked={isDone}
                    onToggleCheck={() => onToggleDone(item.id)}
                    onClick={() => onSelectItem(item.id)}
                  />
                );
              })
            )}
          </Card>
        );
      })}
    </div>
  );
}
