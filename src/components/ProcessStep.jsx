export default function ProcessStep({ n, title, desc }) {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <div
        className="tlb-mono"
        style={{
          flexShrink: 0,
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "2px solid var(--green)",
          color: "var(--green-dark)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
        }}
      >
        {n}
      </div>
      <div>
        <div className="tlb-display" style={{ fontSize: 15.5, marginBottom: 3 }}>
          {title}
        </div>
        <div style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>{desc}</div>
      </div>
    </div>
  );
}
