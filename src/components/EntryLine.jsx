export default function EntryLine({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "1px dashed var(--rule)",
        padding: "9px 0",
        fontSize: 15,
      }}
    >
      <span>{label}</span>
      <span className="tlb-mono" style={{ color: "var(--ink-soft)" }}>
        {value}
      </span>
    </div>
  );
}
