export default function Section({ children, style }) {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: "40px 20px", ...style }}>
      {children}
    </div>
  );
}
