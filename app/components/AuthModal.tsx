"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SupabaseAuthForm from "./SupabaseAuthForm";

interface AuthModalProps {
  isOpen: boolean;
  mode: "login" | "join";
  onClose: () => void;
}

export default function AuthModal({ isOpen, mode, onClose }: AuthModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-[#D4AF37]/70 bg-[#000000] p-6 sm:p-8"
          >
            <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-[#D4AF37]" />
            <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b border-r border-[#D4AF37]" />

            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-xs tracking-[0.16em] uppercase text-[#D4AF37]">
                  {mode === "login" ? "Sign In" : "Join Archive"}
                </span>
                <Link
                  href="/login"
                  onClick={onClose}
                  className="text-[11px] text-[#6E6E6E] hover:text-[#FFFFFF] underline underline-offset-4"
                >
                  Full page
                </Link>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 border border-white/20 text-xs text-[#F5F1E8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <SupabaseAuthForm initialMode={mode} onSuccess={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
