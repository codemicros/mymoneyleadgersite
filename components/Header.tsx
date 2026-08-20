"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";

const primary = [
  ["Features", "/features"],
  ["Money Ledger", "/money-ledger"],
  ["Expense Tracker", "/expense-tracker"],
  ["Income & Expense", "/income-expense-tracker"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [resources, setResources] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-icon-wrap"><Image src="/assets/app-icon-hd.webp" alt="My Money Ledger app icon" width={42} height={42} priority /></span>
          <span><strong>{site.name}</strong><small>by Codemicros</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {primary.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <div className="nav-dropdown" onMouseEnter={() => setResources(true)} onMouseLeave={() => setResources(false)}>
            <button type="button" onClick={() => setResources((v) => !v)}>Resources <ChevronDown size={15} /></button>
            <AnimatePresence>
              {resources && (
                <motion.div className="dropdown-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                  <Link href="/about">About</Link>
                  <Link href="/support">Support</Link>
                  <Link href="/privacy">Privacy Policy</Link>
                  <Link href="/terms">Terms & Conditions</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
        <a className="header-cta" href={site.playUrl} target="_blank" rel="noreferrer">Get the app</a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" onClick={() => setOpen((v) => !v)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <div className="shell mobile-nav-inner">
              {[...primary, ["About", "/about"], ["Support", "/support"], ["Privacy Policy", "/privacy"], ["Terms & Conditions", "/terms"]] .map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
