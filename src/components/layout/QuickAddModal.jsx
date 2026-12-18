import { useState } from "react";
import { Plus, X } from "lucide-react";
import { CLIENTS, MODULES } from "../../data/studioData";
import { Button, Input } from "../ds";

export default function QuickAddModal({ isOpen, role, defaultModule, onClose, onCreate }) {
  const allowedModules = MODULES.filter((m) => role.allowedModules.includes(m.id));
  const initialMod =
    defaultModule && role.allowedModules.includes(defaultModule)
      ? defaultModule
      : allowedModules[0].id;

  const [title, setTitle] = useState("");
  const [moduleId, setModuleId] = useState(initialMod);
  const [clientId, setClientId] = useState(CLIENTS[0].id);
  const [ballInCourt, setBallInCourt] = useState("waiting_us");
  const [dueLabel, setDueLabel] = useState("Due today");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Enter a short title so the team knows what needs action.");
      return;
    }

    onCreate({
      title: title.trim(),
      module: role.allowedModules.includes(moduleId) ? moduleId : allowedModules[0].id,
      clientId,
      ballInCourt,
      dueLabel: dueLabel.trim() || "Upcoming",
      value: value.trim() || "Action item",
      owner: role.name,
    });
    setTitle("");
    setValue("");
    setError("");
    onClose();
  }

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} />
      <div className="modal-card" role="dialog" aria-modal="true" aria-label="New action item">
        <div className="modal-head">
          <h2 className="modal-title">New action item</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close modal">
            <X size={15} />
          </Button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <Input
              id="new-item-title"
              label="What needs to happen?"
              placeholder="e.g., Send revised audio mix link"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError("");
              }}
              error={error}
              autoFocus
            />

            <div className="modal-grid">
              <div className="ds-field">
                <label className="ds-field-label" htmlFor="new-item-mod">
                  App
                </label>
                <select
                  id="new-item-mod"
                  className="ds-select"
                  value={role.allowedModules.includes(moduleId) ? moduleId : allowedModules[0].id}
                  onChange={(e) => setModuleId(e.target.value)}
                >
                  {allowedModules.map((mod) => (
                    <option key={mod.id} value={mod.id}>
                      {mod.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ds-field">
                <label className="ds-field-label" htmlFor="new-item-client">
                  Client
                </label>
                <select
                  id="new-item-client"
                  className="ds-select"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                >
                  {CLIENTS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ds-field">
                <label className="ds-field-label" htmlFor="new-item-ball">
                  Waiting on
                </label>
                <select
                  id="new-item-ball"
                  className="ds-select"
                  value={ballInCourt}
                  onChange={(e) => setBallInCourt(e.target.value)}
                >
                  <option value="waiting_us">Waiting on us</option>
                  <option value="waiting_client">Waiting on client</option>
                </select>
              </div>

              <Input
                id="new-item-due"
                label="Due"
                placeholder="Due today"
                value={dueLabel}
                onChange={(e) => setDueLabel(e.target.value)}
              />
            </div>

            <Input
              id="new-item-value"
              label="Scope or amount (optional)"
              placeholder="e.g., Cut v4 or ₹1,50,000"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>

          <div className="modal-foot">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              <Plus size={14} />
              <span>Add to workspace</span>
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
