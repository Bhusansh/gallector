"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export interface CollectionPlaceholder {
  id: string;
  title: string;
  category: string;
}

const COLLECTIONS: CollectionPlaceholder[] = [
  {
    id: "c1",
    title: "Industrial Rangefinders & Cameras",
    category: "Technology & Optics",
  },
  {
    id: "c2",
    title: "1:64 Diecast Grand Prix Legends",
    category: "Vehicles & Diecast",
  },
  {
    id: "c3",
    title: "Commonwealth Silver & Mint Errors",
    category: "Coins & Currency",
  },
  {
    id: "c4",
    title: "Early Mobile Prototypes",
    category: "Vintage Electronics",
  },
  {
    id: "c5",
    title: "Architectural Monographs",
    category: "Books & Print",
  },
  {
    id: "c6",
    title: "Mechanical Field Watches",
    category: "Horology",
  },
  {
    id: "c7",
    title: "Devonian Trilobites & Minerals",
    category: "Natural History",
  },
  {
    id: "c8",
    title: "Maritime Instruments & Letters",
    category: "Family Archive",
  },
];

interface CollectionSliderProps {
  searchQuery: string;
}

export default function CollectionSlider({
  searchQuery,
}: CollectionSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const normalized = searchQuery.trim().toLowerCase();
  const filtered = normalized
    ? COLLECTIONS.filter(
        (c) =>
          c.title.toLowerCase().includes(normalized) ||
          c.category.toLowerCase().includes(normalized)
      )
    : COLLECTIONS;

  const displayed = filtered.length > 0 ? filtered : COLLECTIONS;

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 340;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(displayed.length - 1, idx)));
  };

  return (
    <section id="collections" className="bg-[#000000] py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Minimal Section Header */}
        <div className="flex items-end justify-between gap-6 pb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#FFFFFF]">
              Curated Collections
            </h2>
            {normalized && (
              <p className="mt-1.5 text-xs text-[#8A8A8A]">
                {filtered.length > 0
                  ? `Showing ${filtered.length} matching collections`
                  : `No exact match for "${searchQuery}"`}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-1 text-xs text-[#7A7A7A]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(displayed.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous collections"
              className="w-10 h-10 flex items-center justify-center border border-white/20 bg-[#000000] text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next collections"
              className="w-10 h-10 flex items-center justify-center border border-[#D4AF37] bg-[#000000] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#000000] transition-colors cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
        >
          {displayed.map((collection, idx) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.05, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group snap-start shrink-0 w-[280px] sm:w-[320px] lg:w-[340px] flex flex-col"
            >
              {/* Clean Empty Placeholder matching 2nd reference screenshot */}
              <div className="relative aspect-[4/5] w-full bg-[#121212] border border-white/10 group-hover:border-[#D4AF37]/70 transition-colors flex items-center justify-center p-6">
                <span className="pointer-events-none absolute top-4 left-4 w-7 h-7 border-t border-l border-[#D4AF37]/70" />
                <span className="pointer-events-none absolute bottom-4 right-4 w-7 h-7 border-b border-r border-[#D4AF37]/70" />

                <span className="text-[11px] tracking-[0.22em] uppercase text-[#6E6E6E] text-center">
                  COLLECTION IMAGE PLACEHOLDER
                </span>
              </div>

              {/* Minimal Caption */}
              <div className="pt-4">
                <h3 className="font-display text-lg font-medium text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                  {collection.title}
                </h3>
                <p className="mt-1 text-xs text-[#7A7A7A]">
                  {collection.category}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
