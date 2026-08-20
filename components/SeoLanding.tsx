import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { PageHero } from "./PageHero";
import { Faq, type FaqItem } from "./Faq";
import { ScreenshotShowcase } from "./ScreenshotShowcase";
import { JsonLd } from "./JsonLd";
import { site } from "@/lib/site";

export function SeoLanding({ eyebrow, title, description, introTitle, intro, bullets, sections, faqs, slug }: {
  eyebrow: string;
  title: string;
  description: string;
  introTitle: string;
  intro: string;
  bullets: string[];
  sections: { title: string; body: string }[];
  faqs: FaqItem[];
  slug: string;
}) {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: site.name, applicationCategory: "FinanceApplication", operatingSystem: "Android, iOS", description, url: `${site.url}/${slug}/`, downloadUrl: site.playUrl, publisher: { "@type": "Organization", name: site.company } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ];
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <section className="section-pad section-rule"><div className="shell split-copy"><MotionReveal><div><p className="section-kicker">Built for clarity</p><h2>{introTitle}</h2><p>{intro}</p></div></MotionReveal><MotionReveal delay={0.08}><div className="check-panel">{bullets.map((b) => <div key={b}><span><Check size={16} /></span><p>{b}</p></div>)}</div></MotionReveal></div></section>
      <section className="section-pad soft-section"><div className="shell"><MotionReveal><p className="section-kicker">Inside the app</p><h2>See the ledger workflow before you install.</h2><p className="section-sub">Real screenshots from the current My Money Ledger Play Store listing.</p></MotionReveal><ScreenshotShowcase /></div></section>
      <section className="section-pad"><div className="shell editorial-grid">{sections.map((s, i) => <MotionReveal key={s.title} delay={i * 0.06}><article className="editorial-card"><span>0{i + 1}</span><h2>{s.title}</h2><p>{s.body}</p></article></MotionReveal>)}</div></section>
      <section className="section-pad faq-section"><div className="shell faq-grid"><MotionReveal><div><p className="section-kicker">Questions</p><h2>Answers before you download.</h2><p>My Money Ledger is designed as a focused ledger, money manager and expense tracker rather than a complicated banking dashboard.</p><Link className="text-link" href="/support">Visit support <ArrowRight size={17} /></Link></div></MotionReveal><MotionReveal delay={0.08}><Faq items={faqs} /></MotionReveal></div></section>
    </>
  );
}
