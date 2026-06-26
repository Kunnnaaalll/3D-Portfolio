"use client";

import React from "react";
import { motion } from "framer-motion";

const recognitions = [
  "AI COMMUNITY LUCKNOW",
  "HackWithUP",
  "GDG LUCKNOW",
  "GEMINI STUDENT AMBASSDOR 2026(BBDU)",
  "AWS Certified",
];

export default function SocialProof() {
  return (
    <section className="relative z-20 bg-[#121212] py-24 px-8 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-white/30 text-sm tracking-widest uppercase mb-12"
        >
          Recognized By
        </motion.p>

        {/* Subtle Static Grid / Marquee fallback for logos */}
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-700">
          {recognitions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeInOut" }}
              className="text-xl md:text-2xl font-bold tracking-tight text-white/50 hover:text-white transition-colors duration-300 select-none"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
