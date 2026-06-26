"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-white mb-20 tracking-tight"
        >
          My <span className="text-white/50 italic">Resume</span>
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative rounded-2xl border border-white/10 overflow-hidden bg-white/5 backdrop-blur">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
            <iframe
              src="https://docs.google.com/document/d/1w6pLyDLYJ-aihwXzhSi-sFq81J3uxVWt/preview"
              className="relative w-full h-[600px] md:h-[700px] border-0"
              title="Resume - Kunal Verma"
              allow="autoplay"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
