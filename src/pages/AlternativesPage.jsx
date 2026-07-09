import Section from "../components/Section.jsx";

const TAX_ALTERNATIVES = [
  ["H&R Block", "Similar guided interview to TurboTax, plus the option to walk into a physical office for in-person help."],
  ["TaxAct", "Usually cheaper than TurboTax at every tier, with a simpler interface and fewer add-ons."],
  ["FreeTaxUSA", "Free federal filing for almost every situation, including self-employment — state filing is a small flat fee."],
];

const BOOKKEEPING_ALTERNATIVES = [
  ["Xero", "QuickBooks' closest rival — unlimited users on every plan, popular with accountants outside the US."],
  ["FreshBooks", "Leans toward invoicing and time tracking for service-based freelancers, lighter than full double-entry accounting."],
  ["Wave", "Free accounting and invoicing for very small businesses, with payroll and payments as paid add-ons."],
];

function AltRow({ name, desc }) {
  return (
    <div style={{ background: "var(--white)", border: "1px solid var(--rule)", borderRadius: 8, padding: "14px 18px", display: "flex", gap: 16 }}>
      <div className="tlb-display" style={{ minWidth: 140, fontSize: 16 }}>
        {name}
      </div>
      <div style={{ fontSize: 14, color: "var(--ink-soft)" }}>{desc}</div>
    </div>
  );
}

export default function AlternativesPage() {
  return (
    <Section style={{ paddingTop: 48 }}>
      <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 10 }}>
        ENTRY NO. 003 — OTHER OPTIONS ON THE SHELF
      </div>
      <h1 className="tlb-display" style={{ fontSize: 36, margin: "0 0 18px" }}>
        Alternatives worth knowing
      </h1>

      <h2 className="tlb-display" style={{ fontSize: 20, marginTop: 20 }}>
        Tax filing
      </h2>
      <div style={{ display: "grid", gap: 14 }}>
        {TAX_ALTERNATIVES.map(([name, desc]) => (
          <AltRow key={name} name={name} desc={desc} />
        ))}
      </div>

      <h2 className="tlb-display" style={{ fontSize: 20, marginTop: 32 }}>
        Bookkeeping
      </h2>
      <div style={{ display: "grid", gap: 14 }}>
        {BOOKKEEPING_ALTERNATIVES.map(([name, desc]) => (
          <AltRow key={name} name={name} desc={desc} />
        ))}
      </div>
    </Section>
  );
}
