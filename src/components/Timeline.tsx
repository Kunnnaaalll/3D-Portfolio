"use client";

import React from "react";
import { motion } from "framer-motion";

const achievements = [
  {
    year: "2025",
    title: "Gen AI Hackathon",
    role: "Runner-Up",
    description: "Developed a generative AI powered application placing second among 500+ participants.",
  },
  {
    year: "2025",
    title: "HackWithUP",
    role: "Finalist",
    description: "Built a digital ration (Digi-Ration) platform to bring transparency and accountability to the public distribution system, ensuring fair and traceable resource allocation.",
  },
  {
    year: "2025",
    title: "Rift by PW",
    role: "Semifinalist",
    description: "Advanced to the semifinal round of a prestigious competitive coding competition, demonstrating strong algorithmic problem-solving skills.",
  },
  {
    year: "2025",
    title: "Algorithm Alliance",
    role: "Team Leader",
    description: "Leading a competitive programming and development team, driving collaborative problem-solving and fostering technical growth among members.",
  },
  {
    year: "2026",
    title: "GEMINI STUDENT AMBASSADOR 2026 (BBDU)",
    role: "Ambassador",
    description: "Selected as a Google Gemini Student Ambassador, representing the program at Babu Banarasi Das University by promoting AI literacy, driving community engagement, and mentoring peers in generative AI technologies.",
  },
  {
    year: "2026",
    title: "Campus Crew Student Ambassador",
    role: "Ambassador",
    description: "Appointed as the Campus Crew Student Ambassador, representing and promoting the brand's vision across the college community.",
  },
  {
    year: "2026",
    title: "Tech Expo 2026",
    role: "State-Level Selection",
    description: "Our team was the sole selection from the entire state of Uttar Pradesh, recognized among competitors across all of UP for an outstanding innovation showcase.",
  },
];

export default function Timeline() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 md:px-24">
      <div className="max-w-4xl mx-auto">
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-white mb-20 tracking-tight text-center md:text-left"
        >
          Milestones & <span className="text-white/50 italic">Achievements</span>
        </motion.h3>

        <div className="relative border-l border-white/10 ml-4 md:ml-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="mb-12 ml-10 relative"
            >
              {/* Glowing Dot on Timeline */}
              <div className="absolute -left-[45px] top-1.5 w-3 h-3 rounded-full bg-white/40 ring-4 ring-[#121212] shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-2">
                <span className="text-sm font-mono text-white/40">{item.year}</span>
                <h4 className="text-2xl font-semibold text-white tracking-wide">
                  {item.title}
                </h4>
              </div>
              
              <h5 className="text-lg text-white/60 font-medium mb-3 italic">
                {item.role}
              </h5>
              
              <p className="text-white/50 leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
