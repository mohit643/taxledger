import { useState } from "react";
import Section from "../components/Section.jsx";
import StatBlock from "../components/StatBlock.jsx";
import PricingCard from "../components/PricingCard.jsx";
import ProcessStep from "../components/ProcessStep.jsx";
import FAQItem from "../components/FAQItem.jsx";

const FAQS = [
  [
    "Do I need both TurboTax and QuickBooks?",
    "Only if you run a business. QuickBooks tracks income and expenses all year; TurboTax (or your accountant, fed by QuickBooks data) files the return once a year. A W-2 employee with no business usually needs TurboTax alone.",
  ],
  [
    "Is there a free version of either?",
    "TurboTax has a genuine Free Edition for simple W-2 returns (roughly a third of filers qualify). QuickBooks Online doesn't have a permanent free plan, but it does offer a 30-day free trial.",
  ],
  [
    "Can I move data between QuickBooks and TurboTax?",
    "Yes — TurboTax can import data from QuickBooks Desktop and Quicken on Windows. For QuickBooks Online, most people export reports or hand books to an accountant who imports them into their own tax software.",
  ],
  [
    "What's the safest way to get help with either product?",
    "Use the help option inside your logged-in account, or type the official URL yourself — turbotax.intuit.com or quickbooks.intuit.com. Don't use a phone number found through a search ad or an unrelated site.",
  ],
];

const REVIEWER_TAKES = [
  ["Forbes Advisor", "rates TurboTax highest for filers who want a fast, guided DIY experience with the option to add expert help partway through."],
  ["NerdWallet", "notes QuickBooks Online's price has climbed sharply in recent renewals, and is worth weighing against simpler tools like Xero for lean teams."],
  ["Fit Small Business", "recommends most growing businesses skip straight to the Plus tier, since inventory and project tracking are what they end up needing anyway."],
];

const QUICK_LINKS = [
  ["compare", "Full comparison", "Side-by-side ledger: pricing, features, who each one is really for."],
  ["alternatives", "Alternatives worth a look", "H&R Block, TaxAct, Xero, FreshBooks, and a few others."],
  ["turbotax", "Getting started with TurboTax", "How to sign up, download, and file — the official way."],
];

export default function Home({ setPage }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* HERO + STATS */}
      <div style={{ background: "var(--ink)", padding: "56px 20px 0" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <div className="tlb-mono" style={{ fontSize: 12, color: "var(--gold)", marginBottom: 12 }}>
            INDEPENDENT REVIEW &amp; GUIDE
          </div>
          <h1 className="tlb-display" style={{ fontSize: 42, lineHeight: 1.1, color: "var(--white)", margin: 0, maxWidth: 640 }}>
            TurboTax and QuickBooks, compared honestly — before you pay for either.
          </h1>
          <p style={{ fontSize: 16, color: "#C7CFDE", maxWidth: 560, marginTop: 16 }}>
            Two Intuit products, two different jobs. We cover features, real 2026 pricing,
            getting started the official way, and a few alternatives worth a look.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <button
              onClick={() => setPage("compare")}
              className="tlb-mono"
              style={{ background: "var(--gold)", color: "var(--ink)", border: "none", padding: "12px 20px", borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 700 }}
            >
              See the full comparison
            </button>
            <button
              onClick={() => setPage("turbotax")}
              className="tlb-mono"
              style={{ background: "transparent", color: "var(--white)", border: "1px solid #556082", padding: "12px 20px", borderRadius: 6, cursor: "pointer", fontSize: 13 }}
            >
              Get started with TurboTax
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40, paddingBottom: 28, borderTop: "1px solid #33406099", paddingTop: 24, flexWrap: "wrap", gap: 16 }}>
            <StatBlock number="2" label="INTUIT PRODUCTS COVERED" />
            <StatBlock number="~37%" label="FILERS QUALIFY FOR FREE EDITION" />
            <StatBlock number="5" label="QUICKBOOKS ONLINE TIERS" />
            <StatBlock number="6" label="ALTERNATIVES REVIEWED" />
          </div>
        </div>
      </div>

      {/* PRICING CARDS */}
      <Section>
        <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 6 }}>
          PRICING SNAPSHOT
        </div>
        <h2 className="tlb-display" style={{ fontSize: 26, margin: "0 0 20px" }}>
          Pick your starting tier
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
          <PricingCard
            badge="Free"
            name="TurboTax Free Edition"
            price="$0"
            sub="federal + state"
            features={["Simple W-2 returns", "EITC & Child Tax Credit", "~37% of filers qualify"]}
            cta="Read the TurboTax guide →"
            onClick={() => setPage("turbotax")}
          />
          <PricingCard
            badge="Most common"
            name="TurboTax Deluxe/Premium"
            price="$40–$140"
            sub="federal, approx."
            features={["Deductions & homeowners", "Investors & self-employed", "Optional expert review"]}
            cta="Read the TurboTax guide →"
            onClick={() => setPage("turbotax")}
            highlight
          />
          <PricingCard
            badge="Business"
            name="QuickBooks Online"
            price="$20–$275"
            sub="per month, by tier"
            features={["Solopreneur to Advanced", "Invoicing, bills, payroll add-on", "Accountant login included"]}
            cta="Read the QuickBooks guide →"
            onClick={() => setPage("quickbooks")}
          />
        </div>
        <p style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 10 }}>
          Approximate — both products change list prices through the year. Confirm on the
          official site before buying.
        </p>
      </Section>

      {/* PROCESS */}
      <Section style={{ paddingTop: 0 }}>
        <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 6 }}>
          HOW TO GET STARTED
        </div>
        <h2 className="tlb-display" style={{ fontSize: 26, margin: "0 0 20px" }}>
          Three steps, done the official way
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: 24 }}>
          <ProcessStep n="1" title="Go to the official site" desc="turbotax.intuit.com or quickbooks.intuit.com — type it yourself, don't follow a link from an ad or unrelated blog." />
          <ProcessStep n="2" title="Sign in or create an Intuit account" desc="This is what unlocks the product — there's no separate 'activation code' for the online versions." />
          <ProcessStep n="3" title="Use in-account help if you're stuck" desc="Official support lives inside your logged-in account, not through a number found via search." />
        </div>
      </Section>

      {/* REVIEWER TAKES */}
      <Section style={{ paddingTop: 0 }}>
        <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 6 }}>
          WHAT OTHER REVIEWERS SAY
        </div>
        <h2 className="tlb-display" style={{ fontSize: 26, margin: "0 0 20px" }}>
          We're not the only ones who looked
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: 18 }}>
          {REVIEWER_TAKES.map(([source, take]) => (
            <div key={source} style={{ background: "var(--white)", border: "1px solid var(--rule)", borderRadius: 8, padding: 18 }}>
              <div className="tlb-display" style={{ fontSize: 14, color: "var(--green-dark)", marginBottom: 6 }}>
                {source}
              </div>
              <div style={{ fontSize: 13.5, color: "var(--ink-soft)", lineHeight: 1.7 }}>{take}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section style={{ paddingTop: 0 }}>
        <div className="tlb-mono" style={{ fontSize: 12, color: "var(--red)", marginBottom: 6 }}>
          FAQ
        </div>
        <h2 className="tlb-display" style={{ fontSize: 26, margin: "0 0 12px" }}>
          Common questions
        </h2>
        <div style={{ background: "var(--white)", border: "1px solid var(--rule)", borderRadius: 10, padding: "4px 20px" }}>
          {FAQS.map(([q, a], i) => (
            <FAQItem key={q} q={q} a={a} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
          ))}
        </div>
      </Section>

      {/* CONTACT / SUPPORT BAND */}
      <Section style={{ paddingTop: 0 }}>
        <div style={{ background: "var(--ink)", borderRadius: 10, padding: "28px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="tlb-display" style={{ color: "var(--white)", fontSize: 19, marginBottom: 6 }}>
              Need account or billing help?
            </div>
            <div style={{ color: "#C7CFDE", fontSize: 13.5 }}>
              We're an independent guide, not Intuit — for real support, go straight to the source.
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="https://turbotax.intuit.com/support" className="tlb-mono" style={{ background: "var(--gold)", color: "var(--ink)", padding: "10px 16px", borderRadius: 6, fontSize: 13, fontWeight: 700 }}>
              TurboTax Support
            </a>
            <a href="https://quickbooks.intuit.com/learn-support" className="tlb-mono" style={{ background: "transparent", color: "var(--white)", border: "1px solid #556082", padding: "10px 16px", borderRadius: 6, fontSize: 13 }}>
              QuickBooks Support
            </a>
          </div>
        </div>
      </Section>

      {/* QUICK LINKS */}
      <Section style={{ paddingTop: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {QUICK_LINKS.map(([id, title, desc]) => (
            <button
              key={id}
              onClick={() => setPage(id)}
              style={{ textAlign: "left", background: "var(--paper-dark)", border: "1px solid var(--rule)", borderRadius: 8, padding: 18, cursor: "pointer" }}
            >
              <div className="tlb-display" style={{ fontSize: 16, marginBottom: 6 }}>
                {title}
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{desc}</div>
            </button>
          ))}
        </div>
      </Section>
    </>
  );
}
