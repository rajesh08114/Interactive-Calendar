"use client";

import { useRef, type TouchEventHandler } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

import { HeroScene } from "@/components/three/HeroScene";
import { MONTH_IMAGES } from "@/lib/monthImages";
import { ThemeToggle } from "@/components/calendar/ThemeToggle";

interface HeroPanelProps {
  viewDate: Date;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export function HeroPanel({ viewDate, onPrev, onNext, onToday }: HeroPanelProps) {
  const touchStartX = useRef<number | null>(null);
  const monthKey = format(viewDate, "M");
  const animationKey = format(viewDate, "yyyy-MM");
  const image = MONTH_IMAGES[monthKey];

  const handleTouchStart: TouchEventHandler<HTMLDivElement> = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd: TouchEventHandler<HTMLDivElement> = (event) => {
    if (touchStartX.current === null) {
      return;
    }

    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 45) {
      return;
    }

    if (deltaX > 0) {
      onPrev();
    } else {
      onNext();
    }
  };

  return (
    <aside
      className="relative flex w-full shrink-0 flex-col overflow-hidden md:w-[40%] lg:w-[45%] xl:max-w-[480px]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative aspect-square w-full flex-1 md:aspect-auto md:h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={animationKey}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.62, ease: "easeInOut" }}
          >
            <Image
              src={image.src}
              alt={image.credit}
              fill
              priority
              sizes="(max-width: 767px) 100vw, (max-width: 1200px) 45vw, 480px"
              className="object-cover object-left md:object-center transition-all duration-700"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0">
          <HeroScene palette={image.palette} />
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background: `linear-gradient(to top right, ${image.palette[0]}e6 45%, transparent 72%)`,
          }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={`title-${animationKey}`}
            className="absolute bottom-4 left-4"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 16, opacity: 0 }}
            transition={{ duration: 0.38 }}
          >
            <p className="mb-1 text-xs font-mono tracking-[0.3em] text-white/85 uppercase">{format(viewDate, "yyyy")}</p>
            <h2 className="font-display text-4xl leading-none font-black text-white md:text-5xl">
              {format(viewDate, "MMMM").toUpperCase()}
            </h2>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <div className="flex w-20">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous month"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md border border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all hover:bg-white/25 hover:scale-105 active:scale-95"
          >
            <ChevronLeft size={16} />
          </button>
        </div>
        <button
          type="button"
          onClick={onToday}
          className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-mono tracking-[0.16em] text-white backdrop-blur-md border border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all hover:bg-white/25 hover:scale-105 active:scale-95 uppercase"
        >
          <CalendarDays size={12} />
          Today
        </button>
        <div className="flex w-20 justify-end gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={onNext}
            aria-label="Next month"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md border border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all hover:bg-white/25 hover:scale-105 active:scale-95"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
