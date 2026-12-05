"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCollectorAuth } from "@/lib/supabase/useAuth";
import { useGallectorStore } from "@/lib/useGallectorStore";
import { CollectionPrivacy } from "@/lib/gallectorData";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, signOut } = useCollectorAuth();
  const { profile, collections, items, updateProfile, toggleFeatured } =
    useGallectorStore(user?.handle);

  const [activeTab, setActiveTab] = useState<
    "collections" | "wishlist"
  >("collections");
  const [privacyFilter, setPrivacyFilter] = useState<
    "all" | CollectionPrivacy
  >("all");
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftBio, setDraftBio] = useState("");
  const [draftInterests, setDraftInterests] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  // Collections belonging to the active collector (plus default seeded personal ones)
  const myCollections = useMemo(() => {
    return collections.filter(
      (col) =>
        col.ownerHandle === profile.handle ||
        col.ownerHandle === "collector_name"
    );
  }, [collections, profile.handle]);

  const myCollectionIds = useMemo(
    () => new Set(myCollections.map((c) => c.id)),
    [myCollections]
  );

  const myItems = useMemo(
    () => items.filter((it) => myCollectionIds.has(it.collectionId)),
    [items, myCollectionIds]
  );

  const wishlistItems = useMemo(
    () => myItems.filter((it) => it.status === "wishlist"),
    [myItems]
  );

  const featuredCollections = useMemo(
    () => myCollections.filter((c) => c.featured).slice(0, 5),
    [myCollections]
  );

  const filteredCollections = useMemo(() => {
    if (privacyFilter === "all") return myCollections;
    return myCollections.filter((c) => c.privacy === privacyFilter);
  }, [myCollections, privacyFilter]);

  const openEdit = () => {
    setDraftName(profile.displayName);
    setDraftBio(profile.bio);
    setDraftInterests(profile.interests.join(", "));
    setEditingProfile(true);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const interests = draftInterests
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    updateProfile({
      displayName: draftName.trim() || profile.displayName,
      bio: draftBio.trim() || profile.bio,
      interests: interests.length > 0 ? interests : profile.interests,
    });
    setEditingProfile(false);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#8A8A8A] flex items-center justify-center text-sm">
        Loading collector profile...
      </div>
    );
  }

  const initials = profile.handle.slice(0, 2).toUpperCase() || "GC";

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F1E8]">
      <Header user={user} hideSearch />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-10 py-8 sm:py-12 space-y-12">
        {/* Collector Identity Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {/* Sharp Square Avatar */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#121212] border border-[#D4AF37] flex items-center justify-center text-2xl font-display font-bold text-[#D4AF37] shrink-0">
              {initials}
            </div>

            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#FFFFFF]">
                  {profile.displayName}
                </h1>
                <span className="text-sm text-[#D4AF37]">@{profile.handle}</span>
              </div>

              <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                {profile.bio}
              </p>

              {/* Collecting Interests Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-2.5 py-1 border border-white/15 bg-[#0A0A0A] text-xs text-[#D8D4CC]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openEdit}
              className="px-5 py-2.5 border border-white/25 bg-[#080808] text-sm text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Edit Profile
            </button>
            <Link
              href="/collections/new"
              className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold transition-colors"
            >
              + New Collection
            </Link>
          </div>
        </section>

        {/* Collector Stats Bar */}
        <section className="grid grid-cols-2 sm:grid-cols-4 border border-white/15 bg-[#080808] divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {[
            { label: "Total Collections", value: myCollections.length },
            { label: "Total Items", value: myItems.length },
            { label: "Interests", value: profile.interests.length },
            { label: "Wishlist Items", value: wishlistItems.length },
          ].map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-display font-bold text-[#FFFFFF]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-[#7A7A7A]">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Featured Collections (3-5 Showcase) */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                Featured Showcase
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#FFFFFF]">
                Featured Collections
              </h2>
            </div>
            <span className="text-xs text-[#7A7A7A]">
              {featuredCollections.length} of 5 featured
            </span>
          </div>

          {featuredCollections.length === 0 ? (
            <div className="p-8 border border-white/10 bg-[#080808] text-sm text-[#7A7A7A]">
              No collections featured yet. Feature up to 5 collections below to
              highlight them on your profile.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredCollections.map((col) => {
                const count = items.filter(
                  (it) => it.collectionId === col.id
                ).length;
                return (
                  <Link
                    key={col.id}
                    href={`/collections/${col.id}`}
                    className="group border border-[#D4AF37]/40 hover:border-[#D4AF37] bg-[#080808] transition-colors flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full bg-[#121212] flex items-center justify-center p-5">
                      <span className="pointer-events-none absolute top-3.5 left-3.5 w-6 h-6 border-t border-l border-[#D4AF37]" />
                      <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-6 h-6 border-b border-r border-[#D4AF37]" />
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#6E6E6E]">
                        COLLECTION IMAGE PLACEHOLDER
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#D4AF37]">
                          <span>{col.subcategory}</span>
                          <span className="uppercase">{col.privacy}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-xl font-medium text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                          {col.title}
                        </h3>
                      </div>
                      <div className="text-xs text-[#7A7A7A]">
                        {count} {count === 1 ? "item" : "items"}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* All Collections & Wishlist Tabs */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("collections")}
                className={`px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                  activeTab === "collections"
                    ? "bg-[#D4AF37] border-[#D4AF37] text-[#000000]"
                    : "border-white/15 text-[#9A9A9A] hover:text-[#FFFFFF]"
                }`}
              >
                All Collections ({myCollections.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("wishlist")}
                className={`px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
                  activeTab === "wishlist"
                    ? "bg-[#D4AF37] border-[#D4AF37] text-[#000000]"
                    : "border-white/15 text-[#9A9A9A] hover:text-[#FFFFFF]"
                }`}
              >
                Wishlist ({wishlistItems.length})
              </button>
            </div>

            {activeTab === "collections" && (
              <div className="flex items-center gap-2 text-xs">
                {(["all", "public", "private", "unlisted"] as const).map(
                  (priv) => (
                    <button
                      key={priv}
                      type="button"
                      onClick={() => setPrivacyFilter(priv)}
                      className={`px-3 py-1.5 border capitalize transition-colors cursor-pointer ${
                        privacyFilter === priv
                          ? "border-[#D4AF37] text-[#D4AF37]"
                          : "border-white/15 text-[#8A8A8A] hover:text-[#FFFFFF]"
                      }`}
                    >
                      {priv}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          {activeTab === "collections" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCollections.map((col) => {
                const count = items.filter(
                  (it) => it.collectionId === col.id
                ).length;
                return (
                  <div
                    key={col.id}
                    className="group border border-white/15 hover:border-[#D4AF37]/70 bg-[#080808] flex flex-col transition-colors"
                  >
                    <Link
                      href={`/collections/${col.id}`}
                      className="relative aspect-[4/3] w-full bg-[#121212] flex items-center justify-center p-5"
                    >
                      <span className="pointer-events-none absolute top-3.5 left-3.5 w-6 h-6 border-t border-l border-[#D4AF37]/70" />
                      <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-6 h-6 border-b border-r border-[#D4AF37]/70" />
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#6E6E6E]">
                        COLLECTION IMAGE PLACEHOLDER
                      </span>
                    </Link>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#7A7A7A]">
                          <span>{col.mainCategory}</span>
                          <span className="uppercase">{col.privacy}</span>
                        </div>
                        <Link href={`/collections/${col.id}`}>
                          <h3 className="mt-1.5 font-display text-lg font-medium text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                            {col.title}
                          </h3>
                        </Link>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-[#8A8A8A]">
                          {count} {count === 1 ? "item" : "items"}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleFeatured(col.id)}
                          className={`px-2.5 py-1 border text-[11px] transition-colors cursor-pointer ${
                            col.featured
                              ? "border-[#D4AF37] text-[#D4AF37]"
                              : "border-white/15 text-[#7A7A7A] hover:text-[#FFFFFF]"
                          }`}
                        >
                          {col.featured ? "Featured" : "Feature"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : wishlistItems.length === 0 ? (
            <div className="p-10 border border-white/10 bg-[#080808] text-center text-sm text-[#8A8A8A]">
              No wishlist items yet. Open any collection and add items marked as
              Wishlist.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => {
                const parentCol = collections.find(
                  (c) => c.id === item.collectionId
                );
                return (
                  <Link
                    key={item.id}
                    href={`/collections/${item.collectionId}`}
                    className="border border-white/15 hover:border-[#D4AF37] bg-[#080808] p-5 transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#D4AF37]">
                      <span>WISHLIST</span>
                      <span>{item.year}</span>
                    </div>
                    <h3 className="font-display text-lg font-medium text-[#FFFFFF]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#8A8A8A]">
                      {item.brand} • {item.model}
                    </p>
                    {parentCol && (
                      <p className="pt-2 text-xs text-[#6E6E6E]">
                        In: {parentCol.title}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {editingProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            onClick={() => setEditingProfile(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md border border-[#D4AF37]/70 bg-[#000000] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                  Edit Collector Profile
                </span>
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="w-8 h-8 border border-white/20 text-xs text-[#FFFFFF] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={saveEdit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Short Biography
                  </label>
                  <textarea
                    rows={3}
                    value={draftBio}
                    onChange={(e) => setDraftBio(e.target.value)}
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Collecting Interests (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={draftInterests}
                    onChange={(e) => setDraftInterests(e.target.value)}
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold cursor-pointer"
                >
                  Save Profile
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer isAuthenticated onLogout={handleLogout} />
    </div>
  );
}
