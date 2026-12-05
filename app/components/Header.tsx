"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { CollectorUser } from "@/lib/supabase/client";

interface HeaderProps {
  user?: CollectorUser | null;
  onOpenAuth?: (mode: "login" | "join") => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  hideSearch?: boolean;
}

const SAMPLE_MESSAGES = [
  {
    id: "m1",
    from: "@numisma_vault",
    text: "Confirmed: that 1943 mint mark is the Type II die variant.",
    time: "12m ago",
  },
  {
    id: "m2",
    from: "@m_leica_archive",
    text: "Added your Rangefinder exhibit to my saved collections.",
    time: "2h ago",
  },
];

const SAMPLE_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Wishlist match found",
    detail: "1974 Seiko 6139-6002 documented by @calibre_notes.",
    time: "18m ago",
  },
  {
    id: "n2",
    title: "Identification note",
    detail: "@folio_press added provenance context to your book entry.",
    time: "3h ago",
  },
];

export default function Header({
  user,
  onOpenAuth,
  searchQuery = "",
  onSearchChange,
  hideSearch = false,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<
    "messages" | "notifications" | "profile" | null
  >(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target =
      document.getElementById("feed") ??
      document.getElementById("collections");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const togglePanel = (panel: "messages" | "notifications" | "profile") => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  const initials = user?.handle?.slice(0, 2).toUpperCase() || "GC";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full bg-[#000000]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Logo */}
        <Link
          href={user ? "/home" : "/"}
          className="shrink-0 flex items-center focus:outline-none"
          aria-label="Gallector Home"
        >
          <Image
            src="/Gallector_Logo_Black_4K.png"
            alt="GALLECTOR"
            width={200}
            height={44}
            priority
            className="h-7 sm:h-8 w-auto object-contain mix-blend-lighten"
          />
        </Link>

        {/* Minimal Search Bar (hidden when after-login hero/search takes center stage) */}
        {!hideSearch && (
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-sm lg:max-w-md items-center border border-white/15 bg-[#080808] focus-within:border-[#D4AF37] transition-colors duration-200"
          >
            <span className="pl-3.5 pr-2.5 text-[#8A8A8A]" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="7" cy="7" r="5" />
                <line x1="11" y1="11" x2="14.5" y2="14.5" />
              </svg>
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search collections..."
              aria-label="Search collections"
              className="w-full bg-transparent py-2 pr-3 text-sm text-[#F5F1E8] placeholder:text-[#6E6E6E] focus:outline-none"
            />
          </form>
        )}

        {/* Right Nav + Auth / Profile Controls */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-7">
            {user ? (
              <>
                <Link
                  href="/home"
                  className="text-sm text-[#FFFFFF] hover:text-[#D4AF37] transition-colors"
                >
                  Explore
                </Link>
                <Link
                  href="/profile"
                  className="text-sm text-[#9A9A9A] hover:text-[#FFFFFF] transition-colors"
                >
                  Profile
                </Link>
                <Link
                  href="/collections/new"
                  className="text-sm text-[#D4AF37] hover:text-[#FFFFFF] transition-colors"
                >
                  + New Collection
                </Link>
              </>
            ) : (
              <>
                <a
                  href="#about"
                  className="text-sm text-[#9A9A9A] hover:text-[#FFFFFF] transition-colors"
                >
                  About
                </a>
                <a
                  href="#contact"
                  className="text-sm text-[#9A9A9A] hover:text-[#FFFFFF] transition-colors"
                >
                  Contact
                </a>
              </>
            )}
          </nav>

          {user ? (
            <div className="relative flex items-center gap-2.5">
              {/* Messages Icon Button */}
              <button
                type="button"
                onClick={() => togglePanel("messages")}
                aria-label="Messages"
                className={`relative w-9 h-9 border flex items-center justify-center transition-colors cursor-pointer ${
                  activePanel === "messages"
                    ? "border-[#D4AF37] text-[#D4AF37] bg-[#0B0B0B]"
                    : "border-white/20 text-[#F5F1E8] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#D4AF37]" />
              </button>

              {/* Notifications Icon Button */}
              <button
                type="button"
                onClick={() => togglePanel("notifications")}
                aria-label="Notifications"
                className={`relative w-9 h-9 border flex items-center justify-center transition-colors cursor-pointer ${
                  activePanel === "notifications"
                    ? "border-[#D4AF37] text-[#D4AF37] bg-[#0B0B0B]"
                    : "border-white/20 text-[#F5F1E8] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#D4AF37]" />
              </button>

              {/* Rectangular Profile Button */}
              <button
                type="button"
                onClick={() => togglePanel("profile")}
                aria-label="Collector profile"
                className={`h-9 px-3 border flex items-center gap-2.5 text-sm transition-colors cursor-pointer ${
                  activePanel === "profile"
                    ? "border-[#D4AF37] bg-[#0F0F0F] text-[#FFFFFF]"
                    : "border-white/25 bg-[#080808] text-[#FFFFFF] hover:border-[#D4AF37]"
                }`}
              >
                <span className="w-5 h-5 bg-[#D4AF37] text-[#000000] text-[10px] font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <span className="text-xs font-medium tracking-wide">
                  @{user.handle}
                </span>
              </button>

              {/* Popover Dropdown */}
              <AnimatePresence>
                {activePanel && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 top-12 w-80 border border-white/20 bg-[#050505] p-4 shadow-2xl z-50"
                  >
                    {activePanel === "messages" && (
                      <div>
                        <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                          <span className="text-xs uppercase tracking-wider text-[#D4AF37]">
                            Messages
                          </span>
                          <span className="text-[11px] text-[#7A7A7A]">
                            2 unread
                          </span>
                        </div>
                        <div className="divide-y divide-white/10">
                          {SAMPLE_MESSAGES.map((m) => (
                            <div key={m.id} className="py-3">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-[#FFFFFF]">
                                  {m.from}
                                </span>
                                <span className="text-[#6E6E6E]">{m.time}</span>
                              </div>
                              <p className="mt-1 text-xs text-[#9A9A9A] leading-relaxed">
                                {m.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activePanel === "notifications" && (
                      <div>
                        <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                          <span className="text-xs uppercase tracking-wider text-[#D4AF37]">
                            Notifications
                          </span>
                          <span className="text-[11px] text-[#7A7A7A]">
                            Recent
                          </span>
                        </div>
                        <div className="divide-y divide-white/10">
                          {SAMPLE_NOTIFICATIONS.map((n) => (
                            <div key={n.id} className="py-3">
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-medium text-[#FFFFFF]">
                                  {n.title}
                                </span>
                                <span className="text-[#6E6E6E]">{n.time}</span>
                              </div>
                              <p className="mt-1 text-xs text-[#9A9A9A] leading-relaxed">
                                {n.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activePanel === "profile" && (
                      <div className="space-y-3">
                        <div className="pb-3 border-b border-white/10">
                          <div className="text-sm font-medium text-[#FFFFFF]">
                            @{user.handle}
                          </div>
                          <div className="text-xs text-[#7A7A7A] mt-0.5">
                            {user.email}
                          </div>
                          {user.interest && (
                            <div className="mt-2 inline-block px-2 py-0.5 border border-[#D4AF37]/50 text-[11px] text-[#D4AF37]">
                              {user.interest}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col gap-2 text-xs">
                          <Link
                            href="/profile"
                            onClick={() => setActivePanel(null)}
                            className="py-1.5 text-[#D4AF37] hover:underline underline-offset-4"
                          >
                            View Collector Profile →
                          </Link>
                          <Link
                            href="/collections/new"
                            onClick={() => setActivePanel(null)}
                            className="py-1.5 text-[#F5F1E8] hover:text-[#D4AF37]"
                          >
                            + Create New Collection →
                          </Link>
                          <Link
                            href="/home"
                            onClick={() => setActivePanel(null)}
                            className="py-1.5 text-[#9A9A9A] hover:text-[#FFFFFF]"
                          >
                            Discovery Feed →
                          </Link>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth?.("login")}
              className="relative px-5 py-2 border border-white/20 text-sm font-medium text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-[#D4AF37]" />
              <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-[#D4AF37]" />
              Login
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 border border-white/20 text-[#F5F1E8] hover:border-[#D4AF37] transition-colors cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {mobileMenuOpen ? (
              <>
                <line x1="3" y1="3" x2="15" y2="15" />
                <line x1="15" y1="3" x2="3" y2="15" />
              </>
            ) : (
              <>
                <line x1="2" y1="5" x2="16" y2="5" />
                <line x1="2" y1="9" x2="16" y2="9" />
                <line x1="2" y1="13" x2="16" y2="13" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#000000]"
          >
            <div className="p-5 space-y-4">
              {!hideSearch && (
                <form
                  onSubmit={(e) => {
                    handleSearchSubmit(e);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center border border-white/15 bg-[#080808] focus-within:border-[#D4AF37]"
                >
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder="Search collections..."
                    className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#6E6E6E] focus:outline-none"
                  />
                </form>
              )}

              <div className="flex flex-col gap-3 pt-1">
                {user ? (
                  <>
                    <div className="flex items-center justify-between border border-white/15 px-3.5 py-2.5">
                      <span className="text-sm text-[#FFFFFF]">
                        @{user.handle}
                      </span>
                      <span className="text-xs text-[#D4AF37]">
                        2 messages • 2 alerts
                      </span>
                    </div>
                    <Link
                      href="/home"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#F5F1E8] py-1"
                    >
                      Explore Feed
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#F5F1E8] py-1"
                    >
                      Collector Profile
                    </Link>
                    <Link
                      href="/collections/new"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#D4AF37] py-1"
                    >
                      + New Collection
                    </Link>
                  </>
                ) : (
                  <>
                    <a
                      href="#about"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#F5F1E8] py-1"
                    >
                      About
                    </a>
                    <a
                      href="#contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#F5F1E8] py-1"
                    >
                      Contact
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAuth?.("login");
                      }}
                      className="w-full py-2.5 border border-[#D4AF37] text-sm font-medium text-[#D4AF37] cursor-pointer"
                    >
                      Login
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
