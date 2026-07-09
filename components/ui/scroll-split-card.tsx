"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SplitCardItem {
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
}

export interface ScrollSplitCardProps {
  containerRef?: React.RefObject<HTMLDivElement | null>;
  imageSrc: string;
  cards: SplitCardItem[];
  className?: string;
}

export function ScrollSplitCard({
  containerRef,
  imageSrc,
  cards,
  className,
}: ScrollSplitCardProps) {
  const localContainerRef = useRef<HTMLDivElement>(null);
  
  // Fallback to internal container if containerRef is not passed
  const activeContainerRef = containerRef || localContainerRef;

  const { scrollYProgress } = useScroll({
    target: activeContainerRef,
    offset: ["start start", "end end"],
  });

  // 1. Split translations: from 0.2 to 0.6 scroll progress
  const leftX = useTransform(scrollYProgress, [0.2, 0.6], ["0%", "-105%"]);
  const rightX = useTransform(scrollYProgress, [0.2, 0.6], ["0%", "105%"]);

  // 2. 3D Card Flips: from 0.6 to 0.9 scroll progress
  const leftFlip = useTransform(scrollYProgress, [0.6, 0.9], [0, 180]);
  const centerFlip = useTransform(scrollYProgress, [0.6, 0.9], [0, 180]);
  const rightFlip = useTransform(scrollYProgress, [0.6, 0.9], [0, -180]);

  // Back face opacity controls to avoid text bleed before flip
  const frontOpacity = useTransform(scrollYProgress, [0.74, 0.76], [1, 0]);
  const backOpacity = useTransform(scrollYProgress, [0.74, 0.76], [0, 1]);

  return (
    <div
      ref={localContainerRef}
      className={cn(
        "relative w-full h-[150vh] flex flex-col justify-start items-center bg-neutral-950 text-white overflow-hidden select-none py-[15vh]",
        className
      )}
    >
      {/* Scroll indicator overlay */}
      <div className="absolute top-[8%] flex flex-col items-center gap-2 z-20">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
          scroll to split & flip card
        </p>
        <span className="h-8 w-px bg-neutral-800" />
      </div>

      {/* Sticky presentation layer */}
      <div className="sticky top-[20vh] w-full max-w-4xl h-[60vh] flex items-center justify-center pointer-events-none">
        <div 
          className="relative w-[90%] sm:w-[500px] h-[340px] flex gap-2"
          style={{ perspective: "1500px" }}
        >
          {/* LEFT PANEL */}
          <motion.div
            style={{
              x: leftX,
              rotateY: leftFlip,
              transformStyle: "preserve-3d",
            }}
            className="relative flex-1 h-full rounded-2xl cursor-pointer pointer-events-auto"
          >
            {/* Front Panel (Cover image slice) */}
            <motion.div 
              style={{ opacity: frontOpacity }}
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src={imageSrc} 
                alt="cover-left" 
                className="absolute left-0 top-0 w-[300%] h-full max-w-none object-cover"
                style={{ transform: "translateX(0%)" }}
              />
              <div className="absolute inset-0 bg-black/30" />
            </motion.div>

            {/* Back Panel (Text Content) */}
            <motion.div
              style={{ 
                rotateY: 180,
                opacity: backOpacity,
                backgroundColor: cards[0]?.bgColor || "#e2e2e2",
                color: cards[0]?.textColor || "#111"
              }}
              className="absolute inset-0 rounded-2xl p-6 flex flex-col justify-between border border-white/5 shadow-2xl backface-hidden"
            >
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase opacity-65">01 // VISION</span>
                <h3 className="text-xl font-bold uppercase tracking-tight mt-3">{cards[0]?.title}</h3>
              </div>
              <p className="text-xs leading-relaxed opacity-85 mt-auto">
                {cards[0]?.description}
              </p>
            </motion.div>
          </motion.div>

          {/* MIDDLE PANEL */}
          <motion.div
            style={{
              rotateY: centerFlip,
              transformStyle: "preserve-3d",
            }}
            className="relative flex-1 h-full rounded-2xl cursor-pointer pointer-events-auto"
          >
            {/* Front Panel (Cover image slice) */}
            <motion.div 
              style={{ opacity: frontOpacity }}
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src={imageSrc} 
                alt="cover-center" 
                className="absolute left-[-100%] top-0 w-[300%] h-full max-w-none object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            {/* Back Panel (Text Content) */}
            <motion.div
              style={{ 
                rotateY: 180,
                opacity: backOpacity,
                backgroundColor: cards[1]?.bgColor || "#1a5bcf",
                color: cards[1]?.textColor || "#fff"
              }}
              className="absolute inset-0 rounded-2xl p-6 flex flex-col justify-between border border-white/5 shadow-2xl backface-hidden"
            >
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase opacity-65">02 // SCALE</span>
                <h3 className="text-xl font-bold uppercase tracking-tight mt-3">{cards[1]?.title}</h3>
              </div>
              <p className="text-xs leading-relaxed opacity-85 mt-auto">
                {cards[1]?.description}
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT PANEL */}
          <motion.div
            style={{
              x: rightX,
              rotateY: rightFlip,
              transformStyle: "preserve-3d",
            }}
            className="relative flex-1 h-full rounded-2xl cursor-pointer pointer-events-auto"
          >
            {/* Front Panel (Cover image slice) */}
            <motion.div 
              style={{ opacity: frontOpacity }}
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src={imageSrc} 
                alt="cover-right" 
                className="absolute left-[-200%] top-0 w-[300%] h-full max-w-none object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
            </motion.div>

            {/* Back Panel (Text Content) */}
            <motion.div
              style={{ 
                rotateY: 180,
                opacity: backOpacity,
                backgroundColor: cards[2]?.bgColor || "#1c1c1c",
                color: cards[2]?.textColor || "#fff"
              }}
              className="absolute inset-0 rounded-2xl p-6 flex flex-col justify-between border border-white/5 shadow-2xl backface-hidden"
            >
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase opacity-65">03 // SPEED</span>
                <h3 className="text-xl font-bold uppercase tracking-tight mt-3">{cards[2]?.title}</h3>
              </div>
              <p className="text-xs leading-relaxed opacity-85 mt-auto">
                {cards[2]?.description}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default ScrollSplitCard;
