"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { screenshots } from "@/lib/site";

export function ScreenshotShowcase() {
  return (
    <div className="screenshot-stage">
      <div className="screenshot-rail">
        {screenshots.map((shot, i) => (
          <motion.figure
            className="screenshot-card"
            key={shot.src}
            initial={{ opacity: 0, y: 40, rotateY: i % 2 ? -9 : 9 }}
            whileInView={{ opacity: 1, y: 0, rotateY: i % 2 ? -3 : 3 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -14, rotateY: 0, rotateX: 0, scale: 1.025 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <Image src={shot.src} alt={shot.alt} width={332} height={592} sizes="(max-width: 700px) 78vw, 280px" />
          </motion.figure>
        ))}
      </div>
    </div>
  );
}
