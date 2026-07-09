import Section from "../components/Section.jsx";
import EntryLine from "../components/EntryLine.jsx";

export default function TurboTaxPage() {
  return (
    <Section style={{ paddingTop: 48 }}>
      <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 10 }}>
        GUIDE — TAX FILING SOFTWARE
      </div>
      <h1 className="tlb-display" style={{ fontSize: 38, margin: "0 0 8px" }}>
        TurboTax, explained
      </h1>
      <p style={{ fontSize: 16, color: "var(--ink-soft)", maxWidth: 640 }}>
        TurboTax is Intuit's do-it-yourself income tax preparation software. It walks you
        through a question-and-answer interview about your income, deductions, and life
        changes, then calculates and files your federal and state returns for you.
      </p>

      <h2 className="tlb-display" style={{ fontSize: 22, marginTop: 40 }}>
        What it actually does
      </h2>
      <ul style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.8 }}>
        <li>Imports W-2s, 1099s, and investment or crypto transactions automatically in many cases</li>
        <li>Runs a guided interview instead of asking you to fill out IRS forms directly</li>
        <li>Checks your return for errors and missed deductions before you file</li>
        <li>E-files directly with the IRS and your state tax agency</li>
        <li>Offers optional access to a human tax expert for review or full preparation</li>
      </ul>

      <h2 className="tlb-display" style={{ fontSize: 22, marginTop: 36 }}>
        Editions, roughly
      </h2>
      <div style={{ background: "var(--white)", border: "1px solid var(--rule)", borderRadius: 10, padding: "20px 26px" }}>
        <EntryLine label="Free Edition — simple W-2 returns" value="$0 fed / $0 state" />
        <EntryLine label="Deluxe — deductions, homeowners" value="~$40–$80 fed" />
        <EntryLine label="Premium — investors & self-employed" value="~$90–$140 fed" />
        <EntryLine label="Live Assisted — expert help while you file" value="add-on pricing" />
        <EntryLine label="Live Full Service — expert files for you" value="starts ~$130+" />
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 8 }}>
        State returns are usually billed separately from federal. TurboTax uses "pay when you
        file" — you can start for free and only pay at the end. Confirm current prices on the
        official site before you commit, since they shift through the season.
      </p>

      <h2 className="tlb-display" style={{ fontSize: 22, marginTop: 36 }}>
        How to actually get it — the official way
      </h2>
      <ol style={{ fontSize: 15, color: "var(--ink-soft)", lineHeight: 1.9 }}>
        <li>
          <strong>Online:</strong> go to <span className="tlb-mono">turbotax.intuit.com</span>{" "}
          and create or sign in to an Intuit account. There's nothing to install — you file in
          the browser.
        </li>
        <li>
          <strong>Mobile:</strong> download the official TurboTax app from the Apple App Store
          or Google Play.
        </li>
        <li>
          <strong>Desktop:</strong> if you'd rather install software, buy the digital download
          directly from Intuit or a major retailer (Amazon, Best Buy, Costco). Physical CDs are
          no longer sold — any "CD" offer elsewhere is a red flag.
        </li>
      </ol>
      <p style={{ fontSize: 14, color: "var(--ink-soft)" }}>
        There's no separate "activation code" step for the online version — signing in to your
        Intuit account is what unlocks your return. Desktop versions do ask for a license code,
        which is emailed to you at purchase and entered inside the installed software.
      </p>

      <div style={{ background: "#FBF3E9", border: "1px solid var(--gold)", borderRadius: 8, padding: 18, marginTop: 24 }}>
        <strong style={{ color: "var(--red)" }}>On support:</strong>{" "}
        <span style={{ fontSize: 14, color: "var(--ink-soft)" }}>
          Real TurboTax support is reached from inside your account (Help menu) or through{" "}
          <span className="tlb-mono">turbotax.intuit.com/support</span>. Be wary of phone
          numbers found via search ads or unrelated blog posts claiming to be "TurboTax
          activation support" — Intuit doesn't cold-call, and scammers specifically target
          tax-season searches. When in doubt, type the URL yourself.
        </span>
      </div>
    </Section>
  );
}
