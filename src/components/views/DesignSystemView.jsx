import { useState } from "react";
import { Search } from "lucide-react";
import { Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs } from "../ds";

const COLOR_SWATCHES = [
  { token: "--bg-page", role: "App canvas", light: "#f5f5f2", dark: "#0f0f0e" },
  { token: "--bg-surface", role: "Cards & sheets", light: "#ffffff", dark: "#181816" },
  { token: "--bg-subtle", role: "Sidebar & tracks", light: "#efefea", dark: "#141412" },
  { token: "--text", role: "Primary ink", light: "#141413", dark: "#f3f2ee" },
  { token: "--client", role: "Waiting on client", light: "#1b5e8f", dark: "#73b7ee" },
  { token: "--us", role: "Waiting on us", light: "#a84f08", dark: "#f2a94d" },
  { token: "--danger", role: "Overdue / critical", light: "#c62828", dark: "#f47166" },
  { token: "--success", role: "Approved / paid", light: "#2b6b3e", dark: "#79c48d" },
];

const TYPE_SCALE = [
  { label: "Display / Page H1", sample: "Before the client call", style: { fontSize: 40, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.08 }, spec: "40px / 800" },
  { label: "Section H2", sample: "Needs attention today", style: { fontSize: 22, fontWeight: 800, letterSpacing: "-0.025em" }, spec: "22px / 800" },
  { label: "Card title H3", sample: "Last thing the client said", style: { fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em" }, spec: "16px / 800" },
  { label: "Body text", sample: "Brighten pouring shot & swap closing VO before Friday release.", style: { fontSize: 14, fontWeight: 500 }, spec: "14px / 500" },
  { label: "Meta / label", sample: "PRJ-101 · SUNRISE FOODS · DUE TODAY", style: { fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }, spec: "11px / 700" },
  { label: "Mono ID / Amount", sample: "INV-2038 · ₹2,40,000", style: { fontFamily: "var(--mono)", fontSize: 12.5, fontWeight: 500 }, spec: "Mono 12.5px" },
];

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 48];

export default function DesignSystemView({ theme = "light" }) {
  const [sampleInput, setSampleInput] = useState("");
  const [demoTab, setDemoTab] = useState("pill-1");
  const [underlineTab, setUnderlineTab] = useState("u-1");
  const [demoChecked, setDemoChecked] = useState(false);

  return (
    <div className="stack">
      <Card
        title="Colours"
        subtitle="Semantic tokens automatically adapt between Light and Dark theme"
      >
        <div className="swatch-grid">
          {COLOR_SWATCHES.map((sw) => (
            <div key={sw.token} className="swatch">
              <div className="swatch-chip" style={{ background: `var(${sw.token})` }} />
              <div className="swatch-info">
                <div className="swatch-name">{sw.token}</div>
                <div className="swatch-hex">{theme === "dark" ? sw.dark : sw.light}</div>
                <div className="swatch-role">{sw.role}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="two-col">
        <Card title="Type scale" subtitle="Plus Jakarta Sans + Arial fallback, JetBrains Mono for IDs">
          {TYPE_SCALE.map((row) => (
            <div key={row.label} className="type-row">
              <div style={row.style}>{row.sample}</div>
              <span className="type-spec">{row.spec}</span>
            </div>
          ))}
        </Card>

        <Card title="Spacing scale" subtitle="4px base unit used across layout, cards, and rows">
          {SPACING.map((px) => (
            <div key={px} className="space-row">
              <span className="type-spec">{px}px</span>
              <div className="space-bar" style={{ width: `${Math.min(px * 4, 240)}px` }} />
            </div>
          ))}
        </Card>
      </div>

      <div className="two-col">
        <Card title="1. Button" subtitle="Primary, secondary, ghost, danger, small, disabled">
          <div className="demo-wrap">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="secondary" size="sm">Small</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </Card>

        <Card title="2. Status Tag" subtitle="One clear meaning per color across all 5 apps">
          <div className="demo-wrap">
            <StatusTag status="waiting_client" />
            <StatusTag status="waiting_us" />
            <StatusTag status="overdue" />
            <StatusTag status="in_progress" />
            <StatusTag status="approved" />
            <StatusTag status="paid" />
            <StatusTag status="scheduled" />
            <StatusTag status="draft" />
          </div>
        </Card>
      </div>

      <div className="two-col">
        <Card title="3. Input" subtitle="Default search with clear button and validation state">
          <div className="demo-stack">
            <Input
              id="ds-search"
              label="Search workspace"
              icon={Search}
              placeholder="Try typing a client name..."
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              onClear={() => setSampleInput("")}
              hint="Supports inline icon and clear action."
            />
            <Input
              id="ds-error"
              label="Invoice PO number"
              defaultValue="PO-10"
              error="PO number must be at least 6 characters."
            />
          </div>
        </Card>

        <Card title="4. Tabs" subtitle="Pill and underline variants with optional counts">
          <div className="demo-stack">
            <Tabs
              variant="pill"
              activeId={demoTab}
              onChange={setDemoTab}
              tabs={[
                { id: "pill-1", label: "All", count: 12 },
                { id: "pill-2", label: "Waiting on us", count: 7 },
                { id: "pill-3", label: "Waiting on client", count: 5 },
              ]}
            />
            <Tabs
              variant="underline"
              activeId={underlineTab}
              onChange={setUnderlineTab}
              tabs={[
                { id: "u-1", label: "Projects" },
                { id: "u-2", label: "Clients" },
                { id: "u-3", label: "Finance" },
              ]}
            />
          </div>
        </Card>
      </div>

      <Card title="5. Table Row" subtitle="Consistent row pattern with check toggle and hover chevron" flush>
        <TableRow
          title="Brighten pouring shot & swap closing VO (Cut v3)"
          meta="PRJ-101 · Sunrise Foods · Pranav Shah"
          appLabel="projects"
          ballInCourt={demoChecked ? undefined : "waiting_us"}
          status={demoChecked ? "approved" : "overdue"}
          statusLabel={demoChecked ? "Done" : undefined}
          rightValue="Hero film"
          rightMeta={demoChecked ? "Cleared" : "Due today"}
          isOverdue={!demoChecked}
          checked={demoChecked}
          onToggleCheck={() => setDemoChecked((prev) => !prev)}
          onClick={() => setDemoChecked((prev) => !prev)}
        />
        <TableRow
          title="Invoice INV-2038 — Sunrise Chai October shoot"
          meta="FIN-301 · Sunrise Foods · Sunrise AP"
          appLabel="finance"
          ballInCourt="waiting_client"
          status="overdue"
          rightValue="₹2,40,000"
          rightMeta="5d overdue"
          isOverdue
        />
      </Card>

      <div className="two-col">
        <Card title="6. Card" subtitle="Surface variants for neutral, client, and studio focus">
          <div className="demo-stack">
            <Card variant="client" title="Client highlight">
              Left blue edge marks items waiting on the client.
            </Card>
            <Card variant="us" title="Studio highlight">
              Left amber edge marks items waiting on our team.
            </Card>
          </div>
        </Card>

        <Card title="7. Empty State" subtitle="Used when a search or queue has no items">
          <EmptyState
            title="All caught up"
            description="No pending tasks remain in this queue right now."
            action={<Button variant="secondary" size="sm">Create task</Button>}
          />
        </Card>
      </div>

      <Card title="8. Alert" subtitle="Info, warning, danger, and success banners">
        <div className="demo-stack">
          <Alert variant="info" title="Upcoming client call">
            Sunrise Foods starts in 10 minutes — last message is pinned at the top of their brief.
          </Alert>
          <Alert variant="warning" title="Restricted workspace">
            Editors only see Projects and Clients inside navigation and Home.
          </Alert>
          <Alert variant="danger" title="Overdue invoice">
            INV-2038 (₹2,40,000) is 5 days past due and awaiting client accounts payable.
          </Alert>
          <Alert variant="success" title="Payment cleared">
            Bloom Skincare settled INV-2041 (₹3,10,000) via NEFT yesterday.
          </Alert>
        </div>
      </Card>
    </div>
  );
}
