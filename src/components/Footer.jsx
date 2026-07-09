export default function Footer() {
  return (
    <div
      style={{
        borderTop: "2px solid var(--ink)",
        marginTop: 60,
        padding: "24px 20px 40px",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <p className="tlb-mono" style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.7 }}>
          The Filing Cabinet is an independent review site. TurboTax and QuickBooks are
          trademarks of Intuit Inc. We are not affiliated with, endorsed by, or officially
          connected to Intuit. For account access, purchases, downloads, or support, always go
          directly to{" "}
          <a href="https://turbotax.intuit.com" style={{ color: "var(--green-dark)" }}>
            turbotax.intuit.com
          </a>{" "}
          or{" "}
          <a href="https://quickbooks.intuit.com" style={{ color: "var(--green-dark)" }}>
            quickbooks.intuit.com
          </a>
          . Pricing shown is approximate, changes seasonally, and should be confirmed on the
          official site before you buy.
        </p>
      </div>
    </div>
  );
}
