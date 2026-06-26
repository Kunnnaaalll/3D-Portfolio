"use client";

import React from "react";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "WebGL / Canvas"],
  },
  {
    category: "Backend",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>,
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"],
  },
  {
    category: "AI / ML",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>,
    items: ["TensorFlow.js", "OpenAI API", "LangChain", "Computer Vision", "Prompt Engineering"],
  },
  {
    category: "Tools",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>,
    items: ["Git", "Docker", "Figma", "Vercel", "AWS", "WebRTC"],
  },
];

export default function Skills() {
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
          Technical <span className="text-white/50 italic">Arsenal</span>
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeInOut" }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-8 text-white/40 group-hover:text-white transition-colors duration-500">
                {skillGroup.icon}
                <h4 className="text-sm font-medium tracking-widest uppercase">
                  {skillGroup.category}
                </h4>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-6">
                {skillGroup.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 group/item cursor-default"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover/item:bg-white transition-colors duration-300" />
                    <span className="text-white/50 group-hover/item:text-white transition-colors duration-300 text-sm md:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
