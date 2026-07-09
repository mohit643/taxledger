import Section from "../components/Section.jsx";
import EntryLine from "../components/EntryLine.jsx";

export default function QuickBooksPage() {
  return (
    <Section style={{ paddingTop: 48 }}>
      <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 10 }}>
        GUIDE — BOOKKEEPING SOFTWARE
      </div>
      <h1 className="tlb-display" style={{ fontSize: 38, margin: "0 0 8px" }}>
        QuickBooks, explained
      </h1>
      <p style={{ fontSize: 16, color: "var(--ink-soft)", maxWidth: 640 }}>
        QuickBooks is Intuit's accounting software for small and mid-sized businesses. Unlike
        TurboTax, it's not a once-a-year tool — it's meant to run continuously, tracking every
        invoice, bill, and bank transaction as the business operates.
      </p>

      <h2 className="tlb-display" style={{ fontSize: 22, marginTop: 40 }}>
        What it actually does
      </h2>
      <ul style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.8 }}>
        <li>Connects to business bank and credit card accounts to pull in transactions</li>
        <li>Sends invoices, tracks who's paid and who hasn't</li>
        <li>Manages bills and vendor payments (accounts payable)</li>
        <li>Runs payroll, as an add-on subscription</li>
        <li>Produces reports — profit &amp; loss, balance sheet, cash flow — for the business or its accountant</li>
      </ul>

      <h2 className="tlb-display" style={{ fontSize: 22, marginTop: 36 }}>
        Plans, roughly (QuickBooks Online)
      </h2>
      <div style={{ background: "var(--white)", border: "1px solid var(--rule)", borderRadius: 10, padding: "20px 26px" }}>
        <EntryLine label="Solopreneur — 1 person, no employees" value="~$20/mo" />
        <EntryLine label="Simple Start — 1 user, full accounting" value="~$35–$40/mo" />
        <EntryLine label="Essentials — 3 users, bill pay, time tracking" value="~$70–$85/mo" />
        <EntryLine label="Plus — 5 users, inventory, projects" value="~$110–$140/mo" />
        <EntryLine label="Advanced — 25 users, custom reporting" value="~$250–$340/mo" />
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 8 }}>
        Payroll and payment processing are billed on top of the base plan, not included in it.
        Intuit typically raises QuickBooks Online prices once a year — check{" "}
        <span className="tlb-mono">quickbooks.intuit.com/pricing</span> for what's current.
      </p>

      <h2 className="tlb-display" style={{ fontSize: 22, marginTop: 36 }}>
        How to actually get started
      </h2>
      <ol style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.9 }}>
        <li>
          Go to <span className="tlb-mono">quickbooks.intuit.com</span> and pick a plan — most
          offer a 30-day free trial or an introductory discount (not usually both).
        </li>
        <li>Create your company file: business name, industry, and entity type.</li>
        <li>Connect your business bank and card accounts so transactions import automatically.</li>
        <li>Set up your chart of accounts — QuickBooks suggests one based on your industry, which you can edit.</li>
        <li>Invite your accountant or bookkeeper as a user, if you have one — QuickBooks has a dedicated accountant login.</li>
      </ol>
      <p style={{ fontSize: 14, color: "var(--ink-soft)" }}>
        QuickBooks Online runs entirely in the browser (or its app) — there's no desktop
        "activation" step. QuickBooks Desktop, a separate installed product, does use a license
        and product number sent by email at purchase.
      </p>

      <div style={{ background: "#FBF3E9", border: "1px solid var(--gold)", borderRadius: 8, padding: 18, marginTop: 24 }}>
        <strong style={{ color: "var(--red)" }}>On support:</strong>{" "}
        <span style={{ fontSize: 14, color: "var(--ink-soft)" }}>
          Official QuickBooks support is reached from inside the product (the "?" Help icon) or
          via <span className="tlb-mono">quickbooks.intuit.com/learn-support</span>. Support
          hours and channels vary by plan — Advanced includes 24/7 support, lower tiers have set
          weekday hours. Treat any "QuickBooks helpline" found outside official Intuit pages as
          unverified.
        </span>
      </div>
    </Section>
  );
}
