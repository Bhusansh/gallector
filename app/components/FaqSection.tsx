"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "What can I collect on Gallector?",
    a: "Anything. Gallector supports over twenty broad categories—from cameras, watches, and diecast cars to coins, books, and custom or mixed personal archives.",
  },
  {
    q: "How is it different from social media or spreadsheets?",
    a: "Social feeds bury your items in timelines, and spreadsheets lack showcase and discovery. Gallector gives each collection a persistent gallery page with object stories and set-completion tracking.",
  },
  {
    q: "Is Gallector a marketplace?",
    a: "No. Gallector is collection-first and story-first, designed around curation, knowledge, and discovery rather than buying and selling.",
  },
  {
    q: "Can my collections be private?",
    a: "Yes. Every collection can remain private, be shared selectively, or be published publicly for other collectors to explore.",
  },
  {
    q: "Do I need a large collection to join?",
    a: "Not at all. Gallector is built equally for someone preserving five meaningful objects and someone cataloguing thousands.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#000000] py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <span className="text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
              FAQ
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#FFFFFF]">
              Common questions
            </h2>
          </motion.div>

          <div className="lg:col-span-8 border-t border-white/15">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="font-display text-lg sm:text-xl font-medium text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                      {item.q}
                    </span>

                    <span
                      className={`shrink-0 w-8 h-8 border flex items-center justify-center text-sm transition-colors ${
                        isOpen
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#000000]"
                          : "border-white/20 text-[#FFFFFF] group-hover:border-[#D4AF37]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm sm:text-base leading-relaxed text-[#8A8A8A]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
