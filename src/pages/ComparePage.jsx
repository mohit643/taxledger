import Section from "../components/Section.jsx";
import Stamp from "../components/Stamp.jsx";

const ROWS = [
  ["Category", "Personal tax filing", "Business accounting"],
  ["Used", "Once a year", "Continuously, year-round"],
  ["Starting price", "$0 (Free Edition)", "~$20/mo (Solopreneur)"],
  ["Top tier (approx.)", "~$140 federal + expert options", "~$275–$340/mo (Advanced)"],
  ["Platforms", "Web, iOS, Android, Desktop download", "Web (Online), separate Desktop product"],
  ["AI assistant", "Intuit Assist (in-return guidance)", "Intuit Assist (bookkeeping, forecasting)"],
  ["Best for", "W-2 employees, freelancers, investors", "Small businesses, agencies, contractors"],
  ["Talks to your accountant?", "Optional expert review add-on", "Built-in accountant user login"],
];

export default function ComparePage() {
  return (
    <Section style={{ paddingTop: 48 }}>
      <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 10 }}>
        ENTRY NO. 002 — HEAD TO HEAD
      </div>
      <h1 className="tlb-display" style={{ fontSize: 36, margin: "0 0 18px" }}>
        TurboTax vs. QuickBooks
      </h1>
      <p style={{ fontSize: 15, color: "var(--ink-soft)", maxWidth: 640, marginBottom: 24 }}>
        This isn't really a "which is better" comparison — the two solve different problems,
        and plenty of small business owners end up using both: QuickBooks all year to run the
        business, TurboTax (or a QuickBooks-fed accountant) once a year to file.
      </p>

      <div style={{ background: "var(--white)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
        {ROWS.map(([label, tt, qb], i) => (
          <div
            key={label}
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1fr 1fr",
              borderBottom: i < ROWS.length - 1 ? "1px solid var(--rule)" : "none",
              background: i === 0 ? "var(--ink)" : i % 2 ? "var(--paper-dark)" : "transparent",
            }}
          >
            <div
              className={i === 0 ? "tlb-mono" : ""}
              style={{ padding: "12px 18px", fontSize: 13.5, color: i === 0 ? "var(--white)" : "var(--ink)", fontWeight: i === 0 ? 700 : 500 }}
            >
              {label}
            </div>
            <div className="tlb-mono" style={{ padding: "12px 18px", fontSize: 13.5, color: i === 0 ? "var(--gold)" : "var(--ink-soft)" }}>
              {tt}
            </div>
            <div className="tlb-mono" style={{ padding: "12px 18px", fontSize: 13.5, color: i === 0 ? "var(--gold)" : "var(--ink-soft)" }}>
              {qb}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Stamp>Verdict: not a rivalry</Stamp>
        <span style={{ fontSize: 14, color: "var(--ink-soft)", alignSelf: "center" }}>
          Freelancer with simple income → TurboTax alone is usually enough. Running a business
          with expenses to track → start with QuickBooks; feed that data to TurboTax or your
          accountant at tax time.
        </span>
      </div>
    </Section>
  );
}
