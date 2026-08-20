import type { Metadata } from "next";
import { Boxes, CalendarDays, FileSpreadsheet, Search, ShieldCheck, WalletCards, Zap, PencilLine } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltCard } from "@/components/TiltCard";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";

export const metadata: Metadata = { title: "Features - Accounts, Credit Debit Ledger & CSV Backup", description: "Explore My Money Ledger features: nested accounts, credit and debit entries, monthly ledgers, search, CSV import/export and synced records.", alternates: { canonical: "/features/" } };
const items: Array<[LucideIcon, string, string]> = [
  [Boxes, "Unlimited account structure", "Create parent accounts and nested sub-accounts to separate personal, business, family, cash or goal-based records."],
  [WalletCards, "Credit and debit entries", "Record money in and money out with title, notes, date and amount. Green credit and red debit keep the ledger readable."],
  [CalendarDays, "Monthly ledger view", "Move between months and review total balance, total credit, total debit and each transaction in the selected period."],
  [PencilLine, "Edit and delete entries", "Correct a transaction when details change, with deliberate confirmation for destructive actions."],
  [Search, "Account search", "Search across the account tree and surface matching sub-accounts without manually opening every branch."],
  [FileSpreadsheet, "CSV import and export", "Export transaction history for records and spreadsheets, then import a CSV when restoring or migrating data."],
  [ShieldCheck, "Phone-based sign in", "Use your phone number for authentication instead of another password to remember."],
  [Zap, "Fast, focused workflow", "The interface is built around ledger tasks rather than adding unrelated finance features that slow down everyday use."],
];
export default function FeaturesPage() { return <><PageHero eyebrow="Product features" title="Everything you need for a clean money ledger. Nothing you do not." description="My Money Ledger focuses on account organization, credit and debit tracking, monthly records and portable CSV data in a fast mobile workflow." />
<section className="section-pad section-rule"><div className="shell feature-grid feature-grid-large">{items.map(([Icon, title, text], i) => <MotionReveal key={String(title)} delay={i * 0.04}><TiltCard className="feature-card feature-card-tall"><div className="feature-icon"><Icon size={22} /></div><h2>{String(title)}</h2><p>{String(text)}</p><span className="card-number">0{i + 1}</span></TiltCard></MotionReveal>)}</div></section>
<section className="section-pad soft-section"><div className="shell"><MotionReveal><p className="section-kicker">Product tour</p><h2>The current app, shown clearly.</h2><p className="section-sub">These are real My Money Ledger screenshots from Google Play, enhanced only for clearer web presentation.</p></MotionReveal><ScreenshotShowcase /></div></section>
</>; }
