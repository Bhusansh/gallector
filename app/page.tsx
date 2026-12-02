"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CollectionSlider from "./components/CollectionSlider";
import IdeaSection from "./components/IdeaSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import { useCollectorAuth } from "@/lib/supabase/useAuth";

export default function Home() {
  const router = useRouter();
  const { user, signOut } = useCollectorAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "join">("login");
  const [searchQuery, setSearchQuery] = useState("");

  const openAuth = (mode: "login" | "join") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F1E8]">
      <Header
        user={user}
        onOpenAuth={openAuth}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <Hero onOpenJoin={() => (user ? router.push("/home") : openAuth("join"))} />
        <CollectionSlider searchQuery={searchQuery} />
        <IdeaSection />
        <FaqSection />
      </main>

      <Footer
        onOpenAuth={openAuth}
        isAuthenticated={Boolean(user)}
        onLogout={handleLogout}
      />

      <AuthModal
        isOpen={authModalOpen}
        mode={authMode}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}
