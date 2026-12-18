import { useState } from "react";
import { ArrowLeftRight, CheckCircle2, PhoneCall, RotateCcw, Send, X } from "lucide-react";
import { getClientById, getModuleMeta } from "../../data/studioData";
import { Alert, Button, Input, StatusTag } from "../ds";

export default function ItemDrawer({
  item,
  notes,
  isDone,
  onClose,
  onToggleDone,
  onFlipBall,
  onAddNote,
  onOpenClientCall,
}) {
  const [noteText, setNoteText] = useState("");

  if (!item) return null;

  const client = getClientById(item.clientId);
  const mod = getModuleMeta(item.module);
  const nextBall = item.ballInCourt === "waiting_us" ? "waiting_client" : "waiting_us";

  function handleNoteSubmit(e) {
    e.preventDefault();
    const cleaned = noteText.trim();
    if (!cleaned) return;
    onAddNote(item.id, cleaned);
    setNoteText("");
  }

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <aside className="item-drawer" aria-label="Action item details">
        <div className="drawer-head">
          <span className="drawer-id">
            {item.id} · {mod?.label}
          </span>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close panel">
            <X size={15} />
            <span>Close</span>
          </Button>
        </div>

        <div>
          <div className="demo-wrap">
            <StatusTag status={isDone ? "approved" : item.ballInCourt} label={isDone ? "Done" : undefined} />
            {!isDone && item.isOverdue && <StatusTag status="overdue" />}
          </div>
          <h2 className="drawer-title">{item.title}</h2>
        </div>

        <Alert
          variant={isDone ? "success" : item.ballInCourt === "waiting_us" ? "warning" : "info"}
          title={
            isDone
              ? "Marked done for today"
              : item.ballInCourt === "waiting_us"
                ? "Ball is in our court"
                : `Waiting on ${client.name}`
          }
        >
          {item.meta}
        </Alert>

        <dl className="modal-grid drawer-facts">
          <div className="fact-item">
            <dt>Client</dt>
            <dd>{client.name}</dd>
          </div>
          <div className="fact-item">
            <dt>Owner</dt>
            <dd>{item.owner}</dd>
          </div>
          <div className="fact-item">
            <dt>Scope / Value</dt>
            <dd>{item.value}</dd>
          </div>
          <div className="fact-item">
            <dt>Due</dt>
            <dd>{item.dueLabel}</dd>
          </div>
        </dl>

        <div className="drawer-section">
          <p className="drawer-section-title">Quick actions</p>
          <div className="demo-wrap">
            <Button variant="primary" size="sm" onClick={() => onToggleDone(item.id)}>
              {isDone ? <RotateCcw size={14} /> : <CheckCircle2 size={14} />}
              <span>{isDone ? "Reopen item" : "Mark done"}</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={() => onFlipBall(item.id, nextBall)}>
              <ArrowLeftRight size={14} />
              <span>
                Move to {nextBall === "waiting_us" ? "Waiting on us" : "Waiting on client"}
              </span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onOpenClientCall(client.id)}>
              <PhoneCall size={14} />
              <span>Open call brief</span>
            </Button>
          </div>
        </div>

        <div className="drawer-section">
          <p className="drawer-section-title">Activity notes ({notes.length})</p>
          {notes.length > 0 && (
            <div className="note-list">
              {notes.map((n) => (
                <div key={n.id} className="note-item">
                  <div className="note-meta">
                    {n.author} · {n.when}
                  </div>
                  <div>{n.text}</div>
                </div>
              ))}
            </div>
          )}

          <form className="demo-stack" onSubmit={handleNoteSubmit}>
            <Input
              as="textarea"
              id="drawer-note-input"
              rows={2}
              placeholder="Add a quick update or call note..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <div>
              <Button type="submit" variant="secondary" size="sm" disabled={!noteText.trim()}>
                <Send size={13} />
                <span>Add note</span>
              </Button>
            </div>
          </form>
        </div>
      </aside>
    </>
  );
}
