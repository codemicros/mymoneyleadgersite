import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { StoreButtons } from "./StoreButtons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <div className="footer-title"><Image src="/assets/app-icon-hd.webp" alt="" width={46} height={46} /><div><strong>My Money Ledger</strong><span>Money manager and expense ledger</span></div></div>
          <p>Track credits, debits, accounts and monthly money records without clutter.</p>
          <StoreButtons compact />
        </div>
        <div className="footer-column"><strong>Product</strong><Link href="/features">Features</Link><Link href="/money-ledger">Money Ledger</Link><Link href="/expense-tracker">Expense Tracker</Link><Link href="/income-expense-tracker">Income & Expense</Link></div>
        <div className="footer-column"><strong>Company</strong><Link href="/about">About Codemicros</Link><Link href="/support">Support</Link><a href={`mailto:${site.supportEmail}`}><Mail size={14} /> Email us</a></div>
        <div className="footer-column"><strong>Legal</strong><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms & Conditions</Link></div>
      </div>
      <div className="shell footer-bottom">
        <p>Copyright {new Date().getFullYear()} Codemicros. All rights reserved.</p>
        <p>Google Play is a trademark of Google LLC. App Store is a trademark of Apple Inc.</p>
      </div>
    </footer>
  );
}
