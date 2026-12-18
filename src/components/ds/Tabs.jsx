export default function Tabs({ tabs, activeId, onChange, variant = "pill", ariaLabel = "Tabs" }) {
  return (
    <div className={`ds-tabs ds-tabs-${variant}`} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`ds-tab ${active ? "is-active" : ""}`}
            onClick={() => onChange(tab.id)}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && <span className="ds-tab-count">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
