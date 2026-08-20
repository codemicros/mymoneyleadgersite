import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { StoreButtons } from "./StoreButtons";

export function PageHero({ eyebrow, title, description, secondaryHref = "/features", secondaryLabel = "Explore features" }: { eyebrow: string; title: string; description: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="page-hero section-pad">
      <div className="shell narrow-shell">
        <MotionReveal><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-lead">{description}</p></MotionReveal>
        <MotionReveal delay={0.08}><div className="page-hero-actions"><StoreButtons /><Link className="text-link" href={secondaryHref}>{secondaryLabel}<ArrowRight size={17} /></Link></div></MotionReveal>
      </div>
    </section>
  );
}
