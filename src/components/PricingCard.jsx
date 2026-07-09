import Stamp from "./Stamp.jsx";

export default function PricingCard({ badge, name, price, sub, features, cta, onClick, highlight }) {
  return (
    <div
      style={{
        background: highlight ? "var(--ink)" : "var(--white)",
        border: `1px solid ${highlight ? "var(--ink)" : "var(--rule)"}`,
        borderRadius: 10,
        padding: 22,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {badge && <Stamp color={highlight ? "var(--gold)" : "var(--green)"}>{badge}</Stamp>}
      <div className="tlb-display" style={{ fontSize: 19, color: highlight ? "var(--white)" : "var(--ink)" }}>
        {name}
      </div>
      <div>
        <span className="tlb-mono" style={{ fontSize: 26, color: highlight ? "var(--gold)" : "var(--green-dark)" }}>
          {price}
        </span>
        <span style={{ fontSize: 12, color: highlight ? "#B9C2D6" : "var(--ink-soft)", marginLeft: 6 }}>
          {sub}
        </span>
      </div>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: highlight ? "#D8DEEA" : "var(--ink-soft)", lineHeight: 1.8 }}>
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <button
        onClick={onClick}
        className="tlb-mono"
        style={{
          marginTop: "auto",
          background: highlight ? "var(--gold)" : "var(--green)",
          color: highlight ? "var(--ink)" : "var(--white)",
          border: "none",
          padding: "10px 14px",
          borderRadius: 6,
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        {cta}
      </button>
    </div>
  );
}
