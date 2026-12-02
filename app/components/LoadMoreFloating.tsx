"use client";

import { motion } from "framer-motion";

interface LoadMoreFloatingProps {
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
  shownCount: number;
  totalCount: number;
}

export default function LoadMoreFloating({
  hasMore,
  loadingMore,
  onLoadMore,
  shownCount,
  totalCount,
}: LoadMoreFloatingProps) {
  if (totalCount === 0) return null;

  return (
    <div className="sticky bottom-6 z-30 flex justify-center px-4 py-6 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-auto"
      >
        {hasMore ? (
          <button
            type="button"
            disabled={loadingMore}
            onClick={onLoadMore}
            className="px-7 py-3 bg-[#000000] border border-[#D4AF37] text-sm font-medium text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#000000] shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition-colors cursor-pointer disabled:opacity-60"
          >
            {loadingMore
              ? "Loading collections..."
              : `Load more collections (${shownCount}/${totalCount})`}
          </button>
        ) : (
          <div className="px-6 py-2.5 bg-[#000000] border border-white/15 text-xs text-[#7A7A7A] shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
            Showing all {totalCount} collections
          </div>
        )}
      </motion.div>
    </div>
  );
}
