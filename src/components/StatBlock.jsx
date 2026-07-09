export default function StatBlock({ number, label }) {
  return (
    <div style={{ textAlign: "center", padding: "0 18px" }}>
      <div className="tlb-display" style={{ fontSize: 30, color: "var(--white)" }}>
        {number}
      </div>
      <div
        className="tlb-mono"
        style={{ fontSize: 11, color: "#B9C2D6", marginTop: 4, letterSpacing: "0.04em" }}
      >
        {label}
      </div>
    </div>
  );
}
