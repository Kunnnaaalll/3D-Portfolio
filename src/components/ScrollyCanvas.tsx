"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 102;
const BASE_URL = "/sequence/frames/KUNAL_";
const EXT = ".webp";

function getFramePath(index: number) {
  const paddedIndex = index.toString().padStart(3, "0");
  return `${BASE_URL}${paddedIndex}${EXT}`;
}

import Overlay from "./Overlay";

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };
      // In case of error, still count it to prevent infinite loading state
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const lastDrawnIndex = useRef(-1);

  // Draw frame on canvas with object-fit: cover logic
  const drawFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0 || !images[index]) return;

    const canvas = canvasRef.current;
    // Optimization: alpha: false makes drawing faster since it's opaque
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const img = images[index];

    // Read cached dimensions
    const width = canvas.width;
    const height = canvas.height;
    if (width === 0 || height === 0) return;

    // Object-fit: cover logic
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    // Because we use object-fit cover, it fully covers the canvas, no need to clearRect
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  const handleResize = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    if (!parent) return;

    const { width, height } = parent.getBoundingClientRect();
    canvas.width = width;
    canvas.height = height;
    
    // Force redraw on resize
    drawFrame(Math.round(frameIndex.get()));
  };

  // Initial draw once loaded
  useEffect(() => {
    if (loaded && images.length > 0) {
      handleResize();
    }
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded, images]);

  // Redraw on scroll (Optimized with requestAnimationFrame and index caching)
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loaded) {
      const idx = Math.round(latest);
      if (idx !== lastDrawnIndex.current) {
        requestAnimationFrame(() => {
          drawFrame(idx);
          lastDrawnIndex.current = idx;
        });
      }
    }
  });

  return (
    <div ref={containerRef} className="relative w-full h-[500vh]">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#121212]">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest uppercase">
            Loading Experience...
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
        {loaded && <Overlay scrollYProgress={scrollYProgress} />}
      </div>
    </div>
  );
}
