export default function Stamp({ children, color = "var(--green)" }) {
  return (
    <span
      style={{
        display: "inline-block",
        border: `2px solid ${color}`,
        color,
        borderRadius: 4,
        padding: "2px 10px",
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        transform: "rotate(-2deg)",
        opacity: 0.9,
      }}
    >
      {children}
    </span>
  );
}
