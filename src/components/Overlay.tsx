"use client";

import { motion, MotionValue, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  const [hasScrolled, setHasScrolled] = useState(false);

  // Instantly trigger the hide after a tiny 0.5% scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.005) {
      if (!hasScrolled) setHasScrolled(true);
    } else {
      if (hasScrolled) setHasScrolled(false);
    }
  });

  // Section 2: 15% to 45%
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.45], [50, -50]);

  // Section 3: 50% to 80%
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.8], [50, -50]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center items-center text-white">
      
      {/* Section 1: Center */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-all duration-300 ${
          hasScrolled ? "opacity-0 -translate-y-10" : "opacity-100 translate-y-0"
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-lg">
          Kunal Verma
        </h1>
        <p className="text-xl md:text-2xl font-light text-white/80 drop-shadow-md">
          Creative Developer.
        </p>
      </div>

      {/* Section 2: Left Aligned */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-24"
      >
        <h2 className="text-4xl md:text-6xl font-semibold max-w-2xl leading-tight">
          I build digital<br />
          <span className="text-white/60 text-5xl md:text-7xl italic">experiences.</span>
        </h2>
      </motion.div>

      {/* Section 3: Right Aligned */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center px-8 md:px-24 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-semibold max-w-2xl leading-tight">
          Bridging design and<br />
          <span className="text-white/60 text-5xl md:text-7xl italic">engineering.</span>
        </h2>
      </motion.div>

    </div>
  );
}
