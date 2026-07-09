const TABS = [
  ["home", "Ledger"],
  ["turbotax", "TurboTax"],
  ["quickbooks", "QuickBooks"],
  ["compare", "Compare"],
  ["alternatives", "Alternatives"],
];

export default function Nav({ page, setPage }) {
  return (
    <div style={{ background: "var(--ink)", padding: "0 20px" }}>
      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          display: "flex",
          alignItems: "flex-end",
          gap: 4,
          flexWrap: "wrap",
          paddingTop: 14,
        }}
      >
        <div
          className="tlb-display"
          style={{
            color: "var(--white)",
            fontSize: 20,
            fontWeight: 700,
            marginRight: 20,
            paddingBottom: 12,
            whiteSpace: "nowrap",
          }}
        >
          The Filing Cabinet
        </div>
        {TABS.map(([id, label]) => {
          const active = page === id;
          return (
            <button
              key={id}
              onClick={() => setPage(id)}
              style={{
                border: "none",
                cursor: "pointer",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 13,
                letterSpacing: "0.04em",
                padding: "10px 16px",
                borderRadius: "6px 6px 0 0",
                background: active ? "var(--paper)" : "#2C3B5C",
                color: active ? "var(--ink)" : "#C7CFDE",
                position: "relative",
                top: active ? 1 : 0,
                transition: "background .15s",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
