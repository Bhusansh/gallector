"use client";

import Image from "next/image";
import Link from "next/link";

interface FooterProps {
  onOpenAuth?: (mode: "login" | "join") => void;
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export default function Footer({
  onOpenAuth,
  isAuthenticated = false,
  onLogout,
}: FooterProps) {
  return (
    <footer id="contact" className="bg-[#000000] text-[#F5F1E8]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8">
          <div>
            <Link href={isAuthenticated ? "/home" : "/"} className="inline-block">
              <Image
                src="/Gallector_Logo_Black_4K.png"
                alt="GALLECTOR"
                width={185}
                height={40}
                className="h-7 w-auto object-contain mix-blend-lighten"
              />
            </Link>
            <p className="mt-3 text-sm text-[#7A7A7A]">
              Every collection has a story. Give it a place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-7 text-sm text-[#9A9A9A]">
            <Link
              href={isAuthenticated ? "/home#feed" : "#collections"}
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/#about"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              About
            </Link>
            <Link
              href="/#faq"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              FAQ
            </Link>
            <a
              href="mailto:concierge@gallector.com"
              className="text-[#D4AF37] hover:underline underline-offset-4"
            >
              concierge@gallector.com
            </a>

            {isAuthenticated && onLogout ? (
              <button
                type="button"
                onClick={onLogout}
                className="px-5 py-2 border border-white/25 bg-[#080808] text-sm font-medium text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                Logout
              </button>
            ) : (
              onOpenAuth && (
                <button
                  type="button"
                  onClick={() => onOpenAuth("join")}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Join
                </button>
              )
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6E6E]">
          <span>© 2026 Gallector</span>
          <span>Universal Collector Archive</span>
        </div>
      </div>
    </footer>
  );
}
