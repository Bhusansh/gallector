"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface AfterLoginHeroProps {
  handle: string;
}

export default function AfterLoginHero({ handle }: AfterLoginHeroProps) {
  return (
    <section className="bg-[#000000] pt-8 pb-6 sm:pt-12 sm:pb-8">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
            Welcome back, @{handle}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FFFFFF] leading-[1.08]">
            Discover curated archives from collectors worldwide
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#8A8A8A]">
            Explore collections by category, follow curators, and document the
            stories behind every object.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/collections/new"
              className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-xs font-semibold transition-colors"
            >
              + New Collection
            </Link>
            <Link
              href="/profile"
              className="px-6 py-2.5 border border-white/25 text-xs font-medium text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
            >
              Collector Profile
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
