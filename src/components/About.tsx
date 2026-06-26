"use client";

import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24"
        >
          {/* Left Column: Introduction */}
          <div>
            <h3 className="text-sm font-medium tracking-widest text-white/40 uppercase mb-8">
              About
            </h3>
            <h4 className="text-3xl md:text-4xl font-semibold text-white leading-tight mb-6">
              Hi, I'm Kunal Verma.<br />
              <span className="text-white/50 italic">Creative Developer.</span>
            </h4>
            <p className="text-lg text-white/60 leading-relaxed mb-6">
              I build intelligent, high-performance digital experiences at the intersection of AI, design, and engineering.
            </p>

            <p className="text-lg text-white/60 leading-relaxed mb-12">
              Driven by curiosity and a passion for innovation, I transform ideas into immersive products that combine seamless user experiences, modern technologies, and impactful storytelling.
            </p>

            <div className="space-y-4 border-l border-white/10 pl-6">
              <div className="flex flex-col">
                <span className="text-white font-medium">Kendriya Vidyalaya, Lucknow Cantt</span>
                <span className="text-white/40 font-mono text-sm">Schooling • 2012 – 2024</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-medium">Babu Banarasi Das University</span>
                <span className="text-white/40 font-mono text-sm">B.Tech CSE • 2024 – 2028</span>
              </div>
            </div>
          </div>

          {/* Right Column: Philosophy */}
          <div className="md:pt-14">
            <h3 className="text-sm font-medium tracking-widest text-white/40 uppercase mb-8">
              Philosophy
            </h3>
            <div className="space-y-6">
              <p className="text-lg text-white/60 leading-relaxed">
                I believe the best websites don't just present information; they make you feel something. It's about precision in the details—from the exact bezier curve of a transition to the sub-millisecond execution of a canvas render loop.
              </p>
              <p className="text-lg text-white/60 leading-relaxed">
                By combining cutting-edge AI integrations with cinematic motion graphics, I aim to push the boundaries of what is possible in a web browser.
              </p>
            </div>

            {/* Quote Card */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6"
            >
              {/* Animated RGB glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-40 blur-md"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(168,85,247,0.5), rgba(59,130,246,0.5), rgba(236,72,153,0.5))",
                }}
              />
              <div className="relative">
                <span className="absolute -top-2 -left-1 text-5xl text-white/20 font-serif select-none leading-none">&ldquo;</span>
                <p className="relative text-lg md:text-xl font-medium text-white/90 italic pl-6 pr-2 leading-relaxed">
                  Waste no time proving your potential. Build something that proves it.
                </p>
                <cite className="block mt-4 pl-6 text-sm font-mono not-italic text-white/40 tracking-wide">
                  — Marcus Aurelius
                </cite>
              </div>
            </motion.blockquote>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
