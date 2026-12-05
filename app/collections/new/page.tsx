"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCollectorAuth } from "@/lib/supabase/useAuth";
import { useGallectorStore } from "@/lib/useGallectorStore";
import { CollectionPrivacy, MAIN_CATEGORIES } from "@/lib/gallectorData";

export default function NewCollectionPage() {
  const router = useRouter();
  const { user, loading, signOut } = useCollectorAuth();
  const { addCollection } = useGallectorStore(user?.handle);

  const [useCustomCategory, setUseCustomCategory] = useState(false);
  const [selectedMainId, setSelectedMainId] = useState(MAIN_CATEGORIES[0].id);
  const [customMainCategory, setCustomMainCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    MAIN_CATEGORIES[0].subcategories[0]
  );
  const [customSubcategory, setCustomSubcategory] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [privacy, setPrivacy] = useState<CollectionPrivacy>("public");
  const [featured, setFeatured] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const currentMainDef = MAIN_CATEGORIES.find((c) => c.id === selectedMainId);
  const detailHints =
    !useCustomCategory && currentMainDef?.detailExamples
      ? currentMainDef.detailExamples[selectedSubcategory]
      : undefined;

  const handleMainChange = (id: string) => {
    setSelectedMainId(id);
    const found = MAIN_CATEGORIES.find((c) => c.id === id);
    if (found && found.subcategories.length > 0) {
      setSelectedSubcategory(found.subcategories[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mainCategory = useCustomCategory
      ? customMainCategory.trim() || "Custom Category"
      : currentMainDef?.name || "Other";
    const subcategory = useCustomCategory
      ? customSubcategory.trim() || "General"
      : customSubcategory.trim() || selectedSubcategory;

    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const created = addCollection({
      title: title.trim(),
      description: description.trim(),
      mainCategory,
      subcategory,
      isCustomCategory: useCustomCategory,
      privacy,
      featured,
      tags,
    });

    router.push(`/collections/${created.id}`);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#8A8A8A] flex items-center justify-center text-sm">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F1E8]">
      <Header user={user} hideSearch />

      <main className="flex-1 mx-auto w-full max-w-4xl px-5 sm:px-10 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
              3-Level Category Structure
            </span>
            <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
              Create a Collection
            </h1>
          </div>
          <Link
            href="/profile"
            className="text-sm text-[#8A8A8A] hover:text-[#FFFFFF]"
          >
            ← Back to Profile
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          {/* Level 1: Main Category or Custom */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-wider text-[#D4AF37]">
                Level 1 — Main Category
              </label>
              <button
                type="button"
                onClick={() => setUseCustomCategory((prev) => !prev)}
                className="text-xs text-[#FFFFFF] border border-white/20 px-3 py-1 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                {useCustomCategory
                  ? "Use Proposed 14 Categories"
                  : "+ Create Custom Category"}
              </button>
            </div>

            {useCustomCategory ? (
              <input
                type="text"
                required
                value={customMainCategory}
                onChange={(e) => setCustomMainCategory(e.target.value)}
                placeholder="e.g. Mechanical Typewriters, Tea Packaging..."
                className="w-full border border-white/20 bg-[#0B0B0B] px-4 py-3 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {MAIN_CATEGORIES.map((cat) => {
                  const active = cat.id === selectedMainId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleMainChange(cat.id)}
                      className={`text-left px-3.5 py-2.5 border text-xs transition-colors cursor-pointer ${
                        active
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#000000] font-semibold"
                          : "border-white/15 bg-[#080808] text-[#D8D4CC] hover:border-white/35"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Level 2: Subcategory */}
          <div className="space-y-3">
            <label className="block text-xs uppercase tracking-wider text-[#D4AF37]">
              Level 2 — Subcategory
            </label>

            {!useCustomCategory && currentMainDef && (
              <div className="flex flex-wrap gap-2">
                {currentMainDef.subcategories.map((sub) => {
                  const active =
                    selectedSubcategory === sub && !customSubcategory.trim();
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setSelectedSubcategory(sub);
                        setCustomSubcategory("");
                      }}
                      className={`px-3.5 py-2 border text-xs transition-colors cursor-pointer ${
                        active
                          ? "border-[#D4AF37] text-[#D4AF37] bg-[#0F0D06]"
                          : "border-white/15 bg-[#080808] text-[#9A9A9A] hover:text-[#FFFFFF]"
                      }`}
                    >
                      {sub}
                    </button>
                  );
                })}
              </div>
            )}

            <input
              type="text"
              value={customSubcategory}
              onChange={(e) => setCustomSubcategory(e.target.value)}
              placeholder={
                useCustomCategory
                  ? "Enter custom subcategory (e.g. Portable Models)"
                  : "Or type a custom subcategory..."
              }
              className="w-full border border-white/20 bg-[#0B0B0B] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#6E6E6E] focus:border-[#D4AF37] focus:outline-none"
            />

            {detailHints && (
              <div className="text-xs text-[#7A7A7A]">
                Supported types: {detailHints.join(", ")}
              </div>
            )}
          </div>

          {/* Level 3: Collection Details */}
          <div className="space-y-5 pt-4 border-t border-white/10">
            <span className="block text-xs uppercase tracking-wider text-[#D4AF37]">
              Level 3 — Your Collection
            </span>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Cover Placeholder Preview */}
              <div className="md:col-span-5">
                <div className="relative aspect-[4/3] w-full bg-[#121212] border border-white/15 flex items-center justify-center p-5">
                  <span className="pointer-events-none absolute top-3.5 left-3.5 w-6 h-6 border-t border-l border-[#D4AF37]" />
                  <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-6 h-6 border-b border-r border-[#D4AF37]" />
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E6E] text-center">
                    COLLECTION COVER PLACEHOLDER
                  </span>
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Collection Name
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. My Vintage Denim Jackets"
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Description / Story
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what connects these items..."
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="denim, levis, 1980s"
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Privacy & Featured */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <label className="block text-xs text-[#8A8A8A] mb-2">
                  Privacy Setting
                </label>
                <div className="grid grid-cols-3 border border-white/15">
                  {(["public", "private", "unlisted"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPrivacy(p)}
                      className={`py-2.5 text-xs capitalize transition-colors cursor-pointer ${
                        privacy === p
                          ? "bg-[#D4AF37] text-[#000000] font-semibold"
                          : "bg-[#080808] text-[#9A9A9A] hover:text-[#FFFFFF]"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-end">
                <label className="w-full flex items-center justify-between border border-white/15 bg-[#080808] px-4 py-2.5 cursor-pointer">
                  <span className="text-xs text-[#D8D4CC]">
                    Feature on Collector Profile
                  </span>
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="accent-[#D4AF37] w-4 h-4"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-4">
            <Link
              href="/profile"
              className="px-6 py-3 border border-white/20 text-sm text-[#FFFFFF] hover:border-white/40"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-8 py-3 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold transition-colors cursor-pointer"
            >
              Create Collection
            </button>
          </div>
        </form>
      </main>

      <Footer isAuthenticated onLogout={handleLogout} />
    </div>
  );
}
