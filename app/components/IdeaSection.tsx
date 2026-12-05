"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    title: "Collection-First",
    body: "Your objects live inside persistent, structured exhibits rather than disappearing down a social feed.",
  },
  {
    title: "Any Category",
    body: "From vintage cameras, watches, and diecast cars to coins, books, and family heirlooms—all in one place.",
  },
  {
    title: "Stories & Provenance",
    body: "Keep photographs, acquisition memories, edition notes, and set-completion milestones together.",
  },
];

export default function IdeaSection() {
  return (
    <section id="about" className="bg-[#000000] py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
              The Idea
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[#FFFFFF]">
              A dedicated home for what you collect.
            </h2>
            <p className="mt-5 border-l-2 border-[#D4AF37] pl-4 text-sm sm:text-base leading-relaxed text-[#E5E2DC]">
              If someone can collect it, display it, preserve it, or take pride
              in owning it, it belongs on Gallector.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 text-base sm:text-lg leading-relaxed text-[#A3A3A3]"
          >
            <p>
              Collectors today scatter their records across spreadsheets,
              camera rolls, forums, and social feeds that treat years of patient
              curation as disposable posts.
            </p>
            <p className="text-[#E5E2DC]">
              Gallector brings every collection together in one calm, curated
              space. Whether you are tracking missing pieces in a series or
              preserving inherited family keepsakes, each object keeps its
              context, history, and meaning.
            </p>
            <p>
              Built without popularity pressure or marketplace clutter, it lets
              people discover unexpected niches, share specialist knowledge, and
              explore collections across every discipline.
            </p>
          </motion.div>
        </div>

        {/* Minimal 3-Column Row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 pt-4 gap-8">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <h3 className="font-display text-xl font-medium text-[#FFFFFF]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8A8A8A]">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
