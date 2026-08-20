import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpenText, Boxes, CalendarDays, CheckCircle2, FileSpreadsheet, Search, ShieldCheck, Smartphone, WalletCards, Zap } from "lucide-react";
import { Hero3D } from "@/components/Hero3D";
import { StoreButtons } from "@/components/StoreButtons";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltCard } from "@/components/TiltCard";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Money Manager, Money Ledger & Expense Tracker",
  description: "Track income, expenses, credit, debit and monthly balances with My Money Ledger. A simple money manager and expense tracker with accounts, sub-accounts and CSV backup.",
  alternates: { canonical: "/" },
};

const features = [
  { icon: Boxes, title: "Accounts that match real life", text: "Create personal, business, family or cash accounts, then organize them with nested sub-accounts." },
  { icon: WalletCards, title: "Credit and debit tracking", text: "Record money in and money out with a clean ledger that keeps every transaction easy to scan." },
  { icon: CalendarDays, title: "Monthly money ledger", text: "Review total balance, monthly credit, monthly debit and individual entries in one structured view." },
  { icon: Search, title: "Fast account search", text: "Find an account or sub-account quickly without digging through a complicated finance dashboard." },
  { icon: FileSpreadsheet, title: "CSV import and export", text: "Export transaction history for spreadsheets or records and import CSV files when you need them." },
  { icon: ShieldCheck, title: "Private account sync", text: "Phone-number sign-in keeps your ledger tied to your account while Firebase handles synchronization." },
];

const faqs = [
  { question: "What is My Money Ledger?", answer: "My Money Ledger is a focused money manager and expense ledger for recording credit, debit, income, expenses and balances across accounts and sub-accounts." },
  { question: "Can I use it as an expense tracker?", answer: "Yes. You can record each expense as a debit, review entries by month and keep personal or small-business spending separated into the accounts you create." },
  { question: "Can I track income and expenses together?", answer: "Yes. Credit entries represent money coming in and debit entries represent money going out, so the same ledger can work as an income expense tracker." },
  { question: "Does it support multiple ledgers or accounts?", answer: "Yes. You can create multiple accounts and nested sub-accounts for personal money, business records, family spending, cash, goals and other use cases." },
  { question: "Can I back up or move my records?", answer: "The current app supports CSV export and import. The Play Store description also states that account data is synchronized through Firebase when you sign in." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, description: site.description },
        { "@context": "https://schema.org", "@type": "SoftwareApplication", name: site.name, applicationCategory: "FinanceApplication", operatingSystem: "Android, iOS", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, description: site.description, downloadUrl: site.playUrl, screenshot: `${site.url}/assets/screenshots/06-credit-debit-hd.webp`, publisher: { "@type": "Organization", name: site.company, url: "https://www.codemicros.com" } },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      ]} />
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <MotionReveal><p className="eyebrow"><span className="status-dot" /> Money manager. Expense tracker. Ledger.</p></MotionReveal>
            <MotionReveal delay={0.05}><h1>Know where your money stands, <span>without the clutter.</span></h1></MotionReveal>
            <MotionReveal delay={0.1}><p className="hero-lead">My Money Ledger is a simple money ledger, expense tracker and income expense tracker for people who want clean credit and debit records, organized accounts and a reliable monthly balance.</p></MotionReveal>
            <MotionReveal delay={0.15}><StoreButtons /></MotionReveal>
            <MotionReveal delay={0.2}><div className="hero-proof"><span><CheckCircle2 size={17} /> Nested accounts</span><span><CheckCircle2 size={17} /> Monthly ledger</span><span><CheckCircle2 size={17} /> CSV backup</span></div></MotionReveal>
          </div>
          <MotionReveal className="hero-visual-wrap" delay={0.08}><Hero3D /></MotionReveal>
        </div>
      </section>

      <section className="signal-strip"><div className="shell signal-grid"><div><strong>Fast entry</strong><span>Credit or debit in seconds</span></div><div><strong>Clear structure</strong><span>Accounts and sub-accounts</span></div><div><strong>Monthly view</strong><span>Balance, income and expenses</span></div><div><strong>Portable records</strong><span>CSV import and export</span></div></div></section>

      <section className="section-pad intro-section"><div className="shell split-copy">
        <MotionReveal><div><p className="section-kicker">A focused money tracker</p><h2>Your everyday ledger, redesigned for a phone.</h2><p>Spreadsheets are powerful. Paper ledgers are familiar. My Money Ledger brings the structure of both into a cleaner mobile workflow for personal money and small-business records.</p><Link className="text-link" href="/money-ledger">Why use a digital money ledger <ArrowRight size={17} /></Link></div></MotionReveal>
        <MotionReveal delay={0.08}><div className="metric-board"><div><span>Money in</span><strong className="credit-text">+12,500</strong></div><div><span>Money out</span><strong className="debit-text">-850</strong></div><div className="metric-balance"><span>Running balance</span><strong>32,500</strong><small>One view across your records</small></div></div></MotionReveal>
      </div></section>

      <section className="section-pad soft-section"><div className="shell"><MotionReveal><p className="section-kicker">Core features</p><h2>Built around the way a ledger should work.</h2><p className="section-sub">No noisy banking dashboard. No visual overload. Just the tools needed to organize money, record transactions and understand the balance.</p></MotionReveal>
        <div className="feature-grid">{features.map((f, i) => <MotionReveal key={f.title} delay={i * 0.04}><TiltCard className="feature-card"><div className="feature-icon"><f.icon size={21} /></div><h3>{f.title}</h3><p>{f.text}</p><span className="card-number">0{i + 1}</span></TiltCard></MotionReveal>)}</div>
      </div></section>

      <section className="section-pad showcase-section"><div className="shell"><MotionReveal><div className="section-heading-row"><div><p className="section-kicker">Real app screens</p><h2>See My Money Ledger before you install it.</h2><p className="section-sub">Crisp versions of the current Play Store screenshots, presented in a 3D scroll gallery.</p></div><div className="icon-showcase"><Image src="/assets/app-icon-hd.webp" alt="My Money Ledger app icon" width={92} height={92} /></div></div></MotionReveal><ScreenshotShowcase /></div></section>

      <section className="section-pad deep-section"><div className="shell"><MotionReveal><p className="section-kicker section-kicker-light">One app. Several money-tracking jobs.</p><h2 className="light-heading">Use it as the ledger you actually need.</h2></MotionReveal><div className="usecase-grid">
        <MotionReveal><Link href="/expense-tracker" className="usecase-card"><Zap /><span>Expense Tracker</span><h3>Capture daily spending and review it month by month.</h3><ArrowRight /></Link></MotionReveal>
        <MotionReveal delay={0.05}><Link href="/income-expense-tracker" className="usecase-card"><WalletCards /><span>Income & Expense</span><h3>Keep money in and money out together in a clean credit-debit ledger.</h3><ArrowRight /></Link></MotionReveal>
        <MotionReveal delay={0.1}><Link href="/money-ledger" className="usecase-card"><BookOpenText /><span>Money Ledger</span><h3>Organize personal, family or small-business records with nested accounts.</h3><ArrowRight /></Link></MotionReveal>
      </div></div></section>

      <section className="section-pad how-section"><div className="shell"><MotionReveal><p className="section-kicker">Simple workflow</p><h2>From a transaction to a useful ledger in three steps.</h2></MotionReveal><div className="steps-grid">
        <MotionReveal><div className="step-card"><span>01</span><Smartphone /><h3>Create your account structure</h3><p>Start with Personal, Business, Family, Cash or another ledger, then add sub-accounts when you want more detail.</p></div></MotionReveal>
        <MotionReveal delay={0.06}><div className="step-card"><span>02</span><Zap /><h3>Record credit or debit</h3><p>Add a title, optional notes, date and amount. Choose credit for money in or debit for money out.</p></div></MotionReveal>
        <MotionReveal delay={0.12}><div className="step-card"><span>03</span><CalendarDays /><h3>Review the monthly picture</h3><p>Open a ledger to see balance, total credit, total debit and individual transactions for the selected month.</p></div></MotionReveal>
      </div></div></section>

      <section className="section-pad search-section"><div className="shell search-grid"><MotionReveal><div><p className="section-kicker">Built for search intent, written for people</p><h2>Looking for a money manager, ledger or expense tracker?</h2><p>These focused guides explain exactly where My Money Ledger fits. Each page targets a real use case instead of repeating the same keywords.</p></div></MotionReveal><MotionReveal delay={0.08}><div className="search-links"><Link href="/money-ledger"><span>Money ledger app</span><ArrowRight /></Link><Link href="/expense-tracker"><span>Expense tracker and expense ledger</span><ArrowRight /></Link><Link href="/income-expense-tracker"><span>Income expense tracker</span><ArrowRight /></Link><Link href="/features"><span>All money management features</span><ArrowRight /></Link></div></MotionReveal></div></section>

      <section className="section-pad faq-section"><div className="shell faq-grid"><MotionReveal><div><p className="section-kicker">FAQ</p><h2>Common questions about the money ledger app.</h2><p>Useful answers for people comparing money managers, expense trackers and simple credit-debit ledgers.</p></div></MotionReveal><MotionReveal delay={0.08}><Faq items={faqs} /></MotionReveal></div></section>

      <section className="section-pad final-cta"><div className="shell"><MotionReveal><div className="cta-panel"><div><p className="section-kicker section-kicker-light">My Money Ledger</p><h2>Bring order to every credit, debit and balance.</h2><p>Available now on Google Play. App Store release is coming soon.</p></div><StoreButtons /></div></MotionReveal></div></section>
    </>
  );
}
