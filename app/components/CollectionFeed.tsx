"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface FeedItem {
  id: string;
  title: string;
  category: string;
  subcategory?: string;
  collector: string;
  initials: string;
  itemsCount: number;
  likes: number;
}

interface CollectionFeedProps {
  items: FeedItem[];
}

export default function CollectionFeed({ items }: CollectionFeedProps) {
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="feed" className="bg-[#000000] py-4 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        {items.length === 0 ? (
          <div className="py-20 text-center border border-white/10 bg-[#080808]">
            <p className="text-base text-[#FFFFFF]">
              No matching collections found.
            </p>
            <p className="mt-1 text-sm text-[#7A7A7A]">
              Try clearing your search or switching categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9">
            {items.map((item, idx) => {
              const isSaved = Boolean(savedIds[item.id]);
              const isLiked = Boolean(likedIds[item.id]);
              const likeCount = item.likes + (isLiked ? 1 : 0);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min((idx % 8) * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col"
                >
                  {/* Clean Matte Placeholder Card linking to Collection Detail */}
                  <Link
                    href={`/collections/${item.id}`}
                    className="relative aspect-[4/3] w-full bg-[#121212] border border-white/10 group-hover:border-[#D4AF37]/70 transition-colors flex items-center justify-center p-5 overflow-hidden"
                  >
                    <span className="pointer-events-none absolute top-3.5 left-3.5 w-6 h-6 border-t border-l border-[#D4AF37]/70" />
                    <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-6 h-6 border-b border-r border-[#D4AF37]/70" />

                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#6E6E6E] text-center">
                      COLLECTION IMAGE PLACEHOLDER
                    </span>

                    {/* Hover Overlay Actions (Dribbble-style) */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-[#000000]/90 border-t border-white/10 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#FFFFFF] truncate">
                        {item.subcategory || item.category}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(e, item.id)}
                        aria-label="Bookmark collection"
                        className={`shrink-0 px-2.5 py-1 border text-[11px] font-medium transition-colors cursor-pointer ${
                          isSaved
                            ? "border-[#D4AF37] bg-[#D4AF37] text-[#000000]"
                            : "border-white/25 text-[#FFFFFF] hover:border-[#D4AF37]"
                        }`}
                      >
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </Link>

                  {/* Minimal Dribbble-style Footer Row */}
                  <div className="pt-3 flex items-center justify-between gap-3">
                    <Link
                      href={`/collections/${item.id}`}
                      className="flex items-center gap-2.5 min-w-0"
                    >
                      <span className="w-6 h-6 bg-[#1A1A1A] border border-white/15 text-[10px] font-semibold text-[#D4AF37] flex items-center justify-center shrink-0">
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-medium text-[#FFFFFF] truncate group-hover:text-[#D4AF37] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#7A7A7A] truncate">
                          @{item.collector}
                        </p>
                      </div>
                    </Link>

                    <div className="flex items-center gap-3 shrink-0 text-xs text-[#7A7A7A]">
                      <button
                        type="button"
                        onClick={() => toggleLike(item.id)}
                        aria-label="Appreciate collection"
                        className={`flex items-center gap-1 transition-colors cursor-pointer ${
                          isLiked ? "text-[#D4AF37]" : "hover:text-[#FFFFFF]"
                        }`}
                      >
                        <span>{isLiked ? "♥" : "♡"}</span>
                        <span>{likeCount}</span>
                      </button>
                      <span>{item.itemsCount}</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
