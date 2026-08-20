"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

export type FaqItem = { question: string; answer: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <article className={`faq-item ${open === i ? "faq-open" : ""}`} key={item.question}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{item.question}</span><motion.span animate={{ rotate: open === i ? 45 : 0 }}><Plus size={19} /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{item.answer}</p></motion.div>}
          </AnimatePresence>
        </article>
      ))}
    </div>
  );
}
