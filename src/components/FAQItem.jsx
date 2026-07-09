export default function FAQItem({ q, a, open, onToggle }) {
  return (
    <div style={{ borderBottom: "1px solid var(--rule)" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          textAlign: "left",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "16px 4px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="tlb-display" style={{ fontSize: 15.5, color: "var(--ink)" }}>
          {q}
        </span>
        <span className="tlb-mono" style={{ color: "var(--green-dark)", fontSize: 16 }}>
          {open ? "–" : "+"}
        </span>
      </button>
      {open && (
        <p style={{ margin: "0 4px 16px", fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.7 }}>
          {a}
        </p>
      )}
    </div>
  );
}
