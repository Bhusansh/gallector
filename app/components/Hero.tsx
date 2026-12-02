"use client";

import { motion } from "framer-motion";

interface HeroProps {
  onOpenJoin: () => void;
}

export default function Hero({ onOpenJoin }: HeroProps) {
  return (
    <section id="top" className="relative bg-[#000000]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 flex flex-col justify-between pt-6 pb-10 sm:pt-8 sm:pb-14">
        {/* Quiet Left & Right Editorial Notes (Reference Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-start justify-between gap-4"
        >
          <p className="text-sm text-[#7A7A7A]">
            Every collection has a story.
          </p>

          <p className="text-sm sm:text-base text-[#D8D4CC] max-w-xs leading-relaxed">
            A living digital archive built for collectors, by collectors.
          </p>
        </motion.div>

        {/* Bold Stacked Headline + Clean CTAs */}
        <div className="pt-8 sm:pt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold uppercase tracking-[-0.02em] leading-[0.96] text-[#FFFFFF]"
          >
            <span className="block">Curating</span>
            <span className="block">
              Collections{" "}
              <span className="text-[#D4AF37]">Building</span>
            </span>
            <span className="block">Legacy</span>
          </motion.h1>

          {/* Clean Solid Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 shrink-0 pb-1"
          >
            <a
              href="#collections"
              className="px-7 py-3.5 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold tracking-wide transition-colors"
            >
              Explore Collection
            </a>

            <button
              type="button"
              onClick={onOpenJoin}
              className="px-7 py-3.5 border border-white/30 bg-[#000000] text-[#FFFFFF] text-sm font-medium tracking-wide hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Join
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
