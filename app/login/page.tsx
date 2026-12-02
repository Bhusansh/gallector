"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SupabaseAuthForm from "../components/SupabaseAuthForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F1E8] flex flex-col justify-between px-5 sm:px-10 py-8">
      {/* Top Bar */}
      <div className="mx-auto w-full max-w-[1440px] flex items-center justify-between">
        <Link href="/" className="inline-block">
          <Image
            src="/Gallector_Logo_Black_4K.png"
            alt="GALLECTOR"
            width={190}
            height={42}
            priority
            className="h-7 sm:h-8 w-auto object-contain mix-blend-lighten"
          />
        </Link>

        <Link
          href="/"
          className="text-sm text-[#8A8A8A] hover:text-[#FFFFFF] transition-colors"
        >
          ← Back to Showcase
        </Link>
      </div>

      {/* Centered Sharp Auth Frame */}
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-md my-10"
      >
        <div className="mb-6">
          <span className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
            Collector Access
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
            Enter the archive
          </h1>
          <p className="mt-2 text-sm text-[#8A8A8A]">
            Sign in with email or OAuth to manage collections and explore feeds.
          </p>
        </div>

        <div className="relative border border-white/15 bg-[#050505] p-6 sm:p-8">
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-[#D4AF37]" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b border-r border-[#D4AF37]" />
          <SupabaseAuthForm initialMode="login" />
        </div>
      </motion.main>

      <div className="mx-auto w-full max-w-[1440px] flex items-center justify-between text-xs text-[#6E6E6E]">
        <span>© 2026 Gallector</span>
        <span>Supabase Auth Free Plan</span>
      </div>
    </div>
  );
}
