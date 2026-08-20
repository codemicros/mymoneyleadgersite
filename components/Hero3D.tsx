"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";

export function Hero3D() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 80, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 18 });

  function move(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div className="hero-stage" onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <motion.div className="hero-scene" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <motion.div className="scene-orbit orbit-one" animate={{ rotateZ: [0, 3, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="scene-orbit orbit-two" animate={{ rotateZ: [0, -4, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="hero-screen screen-back" animate={{ y: [0, -8, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
          <Image src="/assets/screenshots/03-accounts-hd.webp" alt="My Money Ledger accounts screen" fill sizes="240px" priority />
        </motion.div>
        <motion.div className="hero-screen screen-mid" animate={{ y: [0, 7, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
          <Image src="/assets/screenshots/05-add-transactions-hd.webp" alt="My Money Ledger add transaction screen" fill sizes="240px" priority />
        </motion.div>
        <motion.div className="hero-screen screen-front" animate={{ y: [0, -5, 0], rotateZ: [-2, -1, -2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <Image src="/assets/screenshots/06-credit-debit-hd.webp" alt="My Money Ledger credit and debit tracker" fill sizes="260px" priority />
        </motion.div>
        <motion.div className="app-icon-card" animate={{ y: [0, -9, 0], rotateZ: [5, 7, 5] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
          <Image src="/assets/app-icon-hd.webp" alt="My Money Ledger icon" width={92} height={92} priority />
        </motion.div>
        <motion.div className="float-chip float-credit" animate={{ y: [0, -10, 0], x: [0, 4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><span>Credit</span><strong>+12,500</strong></motion.div>
        <motion.div className="float-chip float-debit" animate={{ y: [0, 9, 0], x: [0, -3, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}><span>Debit</span><strong>-850</strong></motion.div>
        <motion.div className="float-chip float-balance" animate={{ y: [0, -6, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}><span>Balance</span><strong>32,500</strong></motion.div>
      </motion.div>
    </div>
  );
}
