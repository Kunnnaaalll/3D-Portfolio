"use client";

import React from "react";
import { motion } from "framer-motion";

// Social cards.
const socials = [
  {
    name: "Email",
    label: "Email",
    handle: "kunal07verma@gmail.com",
    href: "mailto:kunal07verma@gmail.com",
    icon: "/Gmail.webp",
    external: false,
    hidden: false,
  },
  {
    name: "X",
    label: "X",
    handle: "@KUNAL_0FFICIAL",
    href: "https://x.com/KUNAL_0FFICIAL",
    icon: "/X.jpg",
    external: true,
    hidden: false,
  },
  {
    name: "Discord",
    label: "Discord",
    handle: "kunal_010verma",
    href: "https://discord.com/users/kunal_010verma",
    icon: "/Discord.avif",
    external: true,
    hidden: false,
  },
  {
    name: "LeetCode",
    label: "LeetCode",
    handle: "@kunnaaallll",
    href: "https://leetcode.com/u/kunnaaallll/",
    icon: "/leetcode.png",
    external: true,
    hidden: false,
  },
  {
    name: "LinkedIn",
    label: "LinkedIn",
    handle: "@kunal-verma",
    href: "https://www.linkedin.com/in/kunal-verma-37a1a335b/",
    icon: "/linkedin-logo-editorial-free-vector.jpg",
    external: true,
    hidden: false,
  },
  {
    name: "GitHub",
    label: "GitHub",
    handle: "@Kunnnaaalll",
    href: "https://github.com/Kunnnaaalll",
    icon: "/Github.webp",
    external: true,
    hidden: false,
  },
  {
    name: "Vercel",
    label: "Vercel",
    handle: "@Kunnnaaalll",
    href: "https://vercel.com/kunal-verma-s-projects-dea80263",
    icon: "/vercel.svg",
    external: true,
    hidden: false,
  },
];

export default function Contact() {
  const visible = socials.filter((s) => !s.hidden);

  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 md:px-24 border-t border-white/5 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8">
            Let&apos;s build something<br />
            <span className="text-white/50 italic">meaningful together.</span>
          </h2>

          <p className="text-lg text-white/40 mb-16 max-w-2xl mx-auto">
            I&apos;m currently open for new opportunities and collaborations. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>

          {/* Download Resume Button */}
          <motion.a
            href="https://docs.google.com/document/d/1w6pLyDLYJ-aihwXzhSi-sFq81J3uxVWt/export?format=pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-white/15 via-white/10 to-white/15 border border-white/20 backdrop-blur-sm transition-all duration-500 hover:from-white/25 hover:via-white/20 hover:to-white/25 hover:border-white/30 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)] mb-12"
          >
            <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-white/5 to-transparent" />
            <svg className="relative w-5 h-5 text-white/80 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            <span className="relative text-sm font-semibold tracking-wide text-white/90 group-hover:text-white transition-colors">
              Download Resume
            </span>
            <span className="relative text-xs font-mono text-white/30 group-hover:text-white/50 transition-colors">PDF</span>
          </motion.a>

          <div className="flex flex-wrap items-stretch justify-center gap-4 md:gap-6">
            {visible.map((social) => (
              <a
                key={social.name}
                href={social.href}
                {...(social.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={`Open ${social.name}`}
                className="group relative flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/5 backdrop-blur border border-white/10 transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                {/* Subtle hover glow using existing white token */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow:
                      "0 0 30px -8px rgba(255,255,255,0.12), 0 0 1px 0 rgba(255,255,255,0.20) inset",
                  }}
                />

                <span className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-white/[0.04] border border-white/5 overflow-hidden">
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="w-9 h-9 object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                  />
                </span>

                <span className="relative flex flex-col items-start leading-tight">
                  <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-300">
                    {social.label}
                  </span>
                  <span className="text-xs font-mono text-white/30 group-hover:text-white/50 transition-colors duration-300">
                    {social.handle}
                  </span>
                </span>
              </a>
            ))}
          </div>

          {/* Usernames */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-mono text-white/30">
            <span>kunal07verma@gmail.com</span>
            <span className="hidden md:inline text-white/10">•</span>
            <span>@KUNAL_0FFICIAL</span>
            <span className="hidden md:inline text-white/10">•</span>
            <span>@Kunnnaaalll</span>
            <span className="hidden md:inline text-white/10">•</span>
            <span>@Kunnnaaalll</span>
          </div>
        </motion.div>
      </div>

      {/* Subtle bottom gradient / fade out */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
    </section>
  );
}
