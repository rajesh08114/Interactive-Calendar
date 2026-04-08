"use client";

import { motion, Variants } from "framer-motion";

export function CoilBinding() {
  const rings = Array.from({ length: 18 });

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.3,
      },
    },
  };

  const ringAnimation: Variants = {
    hidden: { opacity: 0, y: -15, rotateX: 90 },
    show: { 
      opacity: 1, 
      y: 0, 
      rotateX: 20,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 15,
      }
    },
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="no-print flex h-8 items-end justify-center gap-2 px-8"
    >
      {rings.map((_, index) => (
        <motion.span
          key={index}
          variants={ringAnimation}
          className="h-8 w-4 rounded-full border border-ink/25 bg-linear-to-b from-zinc-200 to-zinc-400 shadow-sm"
          style={{ transformOrigin: "center 20%", perspective: 100 }}
        />
      ))}
    </motion.div>
  );
}
