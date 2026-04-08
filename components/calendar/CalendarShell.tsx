"use client";

import { motion } from "framer-motion";



interface CalendarShellProps {
  children: React.ReactNode;
}

export function CalendarShell({ children }: CalendarShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: -4 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="calendar-shell w-full max-w-6xl"
      style={{ perspective: "1200px" }}
    >

      <section
        className="
          flex flex-col overflow-hidden rounded-t-sm rounded-b-3xl shadow-[0_32px_80px_rgba(20,20,30,0.26),0_8px_24px_rgba(20,20,30,0.12)]
          md:min-h-[620px] transition-colors duration-700
        "
        style={{
          backgroundColor: "var(--paper)",
          backgroundImage: "linear-gradient(to bottom right, color-mix(in oklab, var(--dynamic-accent) 15%, transparent), color-mix(in oklab, var(--dynamic-primary) 15%, transparent))"
        }}
      >
        {children}
      </section>
      <div className="mx-8 h-3 rounded-full bg-black/15 blur-md" />
    </motion.div>
  );
}
