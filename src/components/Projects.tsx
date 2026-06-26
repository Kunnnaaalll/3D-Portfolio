"use client";

import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "AlignX",
    role: "AI-POWERED PHYSIOTHERAPY PLATFORM",
    problem: "Patients often struggle to perform physiotherapy exercises correctly at home, leading to slower recovery.",
    process: "Developed a real-time tracking pipeline using TensorFlow.js and WebRTC for immediate browser-based pose estimation.",
    solution: "An AI-powered physiotherapy coach that analyzes posture and movement to provide corrective visual feedback.",
    impact: "Significantly improved at-home exercise compliance and accuracy for test users.",
    tags: ["React", "TensorFlow.js", "WebRTC", "Tailwind"],
    preview: "/sequence/videos/alignx-overview.mp4",
    frames: [
      "/sequence/frames/KUNAL_000.webp",
      "/sequence/frames/KUNAL_001.webp",
      "/sequence/frames/KUNAL_002.webp",
      "/sequence/frames/KUNAL_003.webp",
      "/sequence/frames/KUNAL_004.webp",
      "/sequence/frames/KUNAL_005.webp",
      "/sequence/frames/KUNAL_006.webp",
      "/sequence/frames/KUNAL_007.webp",
      "/sequence/frames/KUNAL_008.webp",
      "/sequence/frames/KUNAL_009.webp",
    ],
    github: "https://github.com/Kunnnaaalll/AlignX",
    demo: "https://align-x2-0-kunal-verma-s-projects-dea80263.vercel.app",
  },
  
  {
    id: 4,
    title: "STRANGER THINGS",
    role: "IMMERSIVE WEB EXPERIENCE",
    description: "A Stranger Things-inspired web experience that recreates the mysterious and nostalgic atmosphere of the series through cinematic visuals, interactive elements, and modern frontend design. Built to deliver an engaging user journey with responsive layouts, smooth animations, and a visually striking interface.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    preview: "/sequence/screenshots/stranger-things.png",
    github: "https://github.com/Kunnnaaalll/StrangerThings",
    demo: "https://vercel.com/kunal-verma-s-projects-dea80263/stranger-things/AcZfbrisxAe1WE22ZLF68XJixwAS",
  },
  {
    id: 5,
    title: "GAME OF THRONES",
    role: "IMMERSIVE DIGITAL EXPERIENCE",
    description: "An immersive portfolio experience inspired by the world of Game of Thrones. Designed to transform a traditional portfolio into an engaging digital journey through interactive animations, responsive design, and visually rich storytelling. Showcases projects, skills, and achievements through a modern and polished interface.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    preview: "/sequence/screenshots/game-of-thrones.png",
    github: "https://github.com/Kunnnaaalll/GOT",
    demo: "https://got-pupk4n8g6-kunal-verma-s-projects-dea80263.vercel.app",
  },
  {
    id: 6,
    title: "MONEY HEIST",
    role: "CINEMATIC WEB EXPERIENCE",
    description: "A Netflix-inspired portfolio experience based on the iconic Money Heist series. Designed with a bold, cinematic interface featuring immersive visuals, smooth animations, and responsive layouts. The project transforms a traditional portfolio into an engaging storytelling experience while showcasing projects, skills, and achievements through a modern and interactive design.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    preview: "/sequence/screenshots/money-heist.png",
    github: "https://github.com/Kunnnaaalll/MONEY-HEIST",
    demo: "https://vercel.com/kunal-verma-s-projects-dea80263/money-heist/4fp7U3PLuphJDnCUTgAbJxumhVAC",
  },
  // Two blank placeholders (kept layout, theme, font same — empty content)
  {
    id: 7,
    title: "HARRY POTTER",
    role: "MAGICAL WEB EXPERIENCE",
    description: "HARRY POTTER – Immersive Themed Web Experience\n\nA Harry Potter-inspired web experience designed to capture the magical atmosphere of the wizarding world through immersive visuals, interactive elements, and cinematic storytelling. Features responsive layouts, smooth animations, and a carefully crafted user interface that transforms a traditional website into an engaging magical journey.\n\nTech Stack: React, JavaScript, Tailwind CSS",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    preview: "/sequence/screenshots/harry-potter.png",
    github: "https://github.com/Kunnnaaalll/harryPotter",
    demo: "https://harry-potter-steel-phi.vercel.app/",
  },
  {
    id: 8,
    title: "PharmaGuard",
    role: "HEALTHCARE MANAGEMENT SYSTEM",
    description: "PharmaGuard is a healthcare-focused web application designed to streamline medicine inventory management and improve medication safety. The platform enables users to track medicine stock, monitor expiry dates, receive timely alerts for expiring medicines, and manage pharmaceutical data efficiently. Built with a focus on accessibility, automation, and healthcare reliability, PharmaGuard helps reduce medicine wastage and improve inventory visibility.\n\nTech Stack: React, JavaScript, Tailwind CSS",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    preview: "/sequence/screenshots/pharmaguard.png",
    github: "https://github.com/Kunnnaaalll/PharmaGuard",
    demo: "https://pharma-garud2-two.vercel.app/",
  },
];

function ProjectPreview({ project }: { project: any }) {
  const { preview, frames } = project;

  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    if (!frames || frames.length === 0) return;
    const iv = setInterval(() => {
      setIdx((i) => (i + 1) % frames.length);
    }, 100);
    return () => clearInterval(iv);
  }, [frames]);

  if (preview && preview.endsWith('.mp4')) {
    return (
      <video
        src={preview}
        className="w-full h-full object-cover"
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
      />
    );
  }

  if (frames && frames.length > 0) {
    return (
      <img src={frames[idx]} alt="project preview" className="w-full h-full object-cover" />
    );
  }

  return preview ? <img src={preview} alt="project preview" className="w-full h-full object-cover" /> : null;
}

export default function Projects() {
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
          Featured <span className="text-white/50 italic">Projects</span>
        </motion.h3>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="group relative flex flex-col md:flex-row gap-12 items-start"
            >
              {/* Cinematic Preview Area */}
              <div className="w-full md:w-1/2 relative rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/5 aspect-video flex items-center justify-center group-hover:border-white/10 transition-colors duration-500">
                <a
                  href={project.demo ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo (Vercel) for ${project.title}`}
                  className="absolute inset-0 z-0"
                >
                  <ProjectPreview project={project} />
                </a>

                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] to-transparent z-10 opacity-60 pointer-events-none" />
                <span className="text-white/20 tracking-widest uppercase text-sm z-20">Project Footage</span>
                <div className="absolute z-20">
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/80 opacity-90">
                    <path d="M5 3v18l15-9-15-9z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Storytelling Content Area */}
              <div className="w-full md:w-1/2 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="text-3xl font-semibold text-white mb-2 tracking-wide">
                      {project.title}
                    </h4>
                    <span className="text-white/40 font-mono text-sm uppercase tracking-widest">{project.role}</span>
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" aria-label={`View ${project.title} source on GitHub`}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                    <a href={project.demo} className="text-white/40 hover:text-white transition-colors" aria-label="View Live Demo">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    </a>
                  </div>
                </div>

                <div className="space-y-6 mb-8 text-lg text-white/60 leading-relaxed">
                  {project.description ? (
                    <p className="whitespace-pre-line">{project.description}</p>
                  ) : (
                    <>
                      <p><strong className="text-white/80 font-medium">Problem:</strong> {project.problem}</p>
                      <p><strong className="text-white/80 font-medium">Process:</strong> {project.process}</p>
                      <p><strong className="text-white/80 font-medium">Solution:</strong> {project.solution}</p>
                      <p><strong className="text-white/80 font-medium">Impact:</strong> {project.impact}</p>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-xs font-medium text-white/50 bg-white/5 border border-white/10 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
