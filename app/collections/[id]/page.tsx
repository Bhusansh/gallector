"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCollectorAuth } from "@/lib/supabase/useAuth";
import { useGallectorStore } from "@/lib/useGallectorStore";
import {
  CollectionItem,
  CollectionPrivacy,
  ItemOwnershipStatus,
} from "@/lib/gallectorData";

function CollectionDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, loading, signOut } = useCollectorAuth();
  const {
    profile,
    collections,
    items,
    addItem,
    removeItem,
    toggleFeatured,
    updateCollectionPrivacy,
  } = useGallectorStore(user?.handle);

  const [statusFilter, setStatusFilter] = useState<
    "all" | ItemOwnershipStatus
  >("all");
  const [addingItem, setAddingItem] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  // Add Item Form State
  const [itemName, setItemName] = useState("");
  const [itemBrand, setItemBrand] = useState("");
  const [itemModel, setItemModel] = useState("");
  const [itemYear, setItemYear] = useState("");
  const [itemDate, setItemDate] = useState("");
  const [itemValue, setItemValue] = useState("");
  const [itemStatus, setItemStatus] = useState<ItemOwnershipStatus>("owned");
  const [itemTags, setItemTags] = useState("");
  const [itemDesc, setItemDesc] = useState("");
  const [itemPhotos, setItemPhotos] = useState(3);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const collection = collections.find((c) => c.id === params.id);

  const collectionItems = useMemo(() => {
    if (!collection) return [];
    const list = items.filter((it) => it.collectionId === collection.id);
    if (statusFilter === "all") return list;
    return list.filter((it) => it.status === statusFilter);
  }, [collection, items, statusFilter]);

  const allItemsCount = collection
    ? items.filter((it) => it.collectionId === collection.id).length
    : 0;
  const ownedCount = collection
    ? items.filter(
        (it) => it.collectionId === collection.id && it.status === "owned"
      ).length
    : 0;
  const wishlistCount = collection
    ? items.filter(
        (it) => it.collectionId === collection.id && it.status === "wishlist"
      ).length
    : 0;

  const isOwner =
    collection &&
    (collection.ownerHandle === profile.handle ||
      collection.ownerHandle === "collector_name");

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collection) return;
    addItem({
      collectionId: collection.id,
      name: itemName.trim(),
      brand: itemBrand.trim() || "Unbranded",
      model: itemModel.trim() || "Standard",
      year: itemYear.trim() || "—",
      acquisitionDate: itemDate || undefined,
      estimatedValue: itemValue.trim() || undefined,
      status: itemStatus,
      tags: itemTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      description: itemDesc.trim() || "Documented in collection archive.",
      photoCount: itemPhotos,
    });
    setItemName("");
    setItemBrand("");
    setItemModel("");
    setItemYear("");
    setItemDate("");
    setItemValue("");
    setItemTags("");
    setItemDesc("");
    setAddingItem(false);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#8A8A8A] flex items-center justify-center text-sm">
        Loading collection...
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F1E8]">
        <Header user={user} hideSearch />
        <main className="flex-1 flex flex-col items-center justify-center px-5 text-center space-y-4">
          <h1 className="font-display text-3xl text-[#FFFFFF]">
            Collection not found
          </h1>
          <Link
            href="/home"
            className="px-6 py-2.5 bg-[#D4AF37] text-[#000000] text-sm font-semibold"
          >
            Back to Explore
          </Link>
        </main>
        <Footer isAuthenticated onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F1E8]">
      <Header user={user} hideSearch />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-10 py-8 sm:py-12 space-y-10">
        {/* 3-Level Category Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A8A8A]">
            <Link href="/home" className="hover:text-[#FFFFFF]">
              Explore
            </Link>
            <span>/</span>
            <span className="text-[#D8D4CC]">{collection.mainCategory}</span>
            <span>/</span>
            <span className="text-[#D4AF37]">{collection.subcategory}</span>
          </div>

          <Link
            href="/profile"
            className="text-xs text-[#8A8A8A] hover:text-[#FFFFFF]"
          >
            @{collection.ownerHandle}
          </Link>
        </div>

        {/* Collection Overview Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-1 border border-white/20 text-[11px] uppercase tracking-wider text-[#D8D4CC]">
                {collection.privacy}
              </span>
              {collection.featured && (
                <span className="px-2.5 py-1 border border-[#D4AF37] text-[11px] uppercase tracking-wider text-[#D4AF37]">
                  Featured
                </span>
              )}
              {collection.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-[#0D0D0D] text-[11px] text-[#8A8A8A]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF]">
              {collection.title}
            </h1>

            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              {collection.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isOwner && (
              <>
                <select
                  value={collection.privacy}
                  onChange={(e) =>
                    updateCollectionPrivacy(
                      collection.id,
                      e.target.value as CollectionPrivacy
                    )
                  }
                  aria-label="Collection privacy"
                  className="border border-white/20 bg-[#080808] px-3.5 py-2.5 text-xs text-[#FFFFFF] uppercase cursor-pointer"
                >
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                  <option value="unlisted">Unlisted</option>
                </select>

                <button
                  type="button"
                  onClick={() => toggleFeatured(collection.id)}
                  className={`px-4 py-2.5 border text-xs transition-colors cursor-pointer ${
                    collection.featured
                      ? "border-[#D4AF37] text-[#D4AF37]"
                      : "border-white/20 text-[#9A9A9A] hover:text-[#FFFFFF]"
                  }`}
                >
                  {collection.featured ? "Featured" : "Feature"}
                </button>

                <button
                  type="button"
                  onClick={() => setAddingItem(true)}
                  className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold transition-colors cursor-pointer"
                >
                  + Add Item
                </button>
              </>
            )}
          </div>
        </section>

        {/* Stats & Filter Row */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm">
            <span>
              <strong className="text-[#FFFFFF]">{allItemsCount}</strong>{" "}
              <span className="text-[#7A7A7A]">Total Items</span>
            </span>
            <span>
              <strong className="text-[#FFFFFF]">{ownedCount}</strong>{" "}
              <span className="text-[#7A7A7A]">Owned</span>
            </span>
            <span>
              <strong className="text-[#D4AF37]">{wishlistCount}</strong>{" "}
              <span className="text-[#7A7A7A]">Wishlist</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            {(
              [
                { id: "all", label: "All" },
                { id: "owned", label: "Owned" },
                { id: "wishlist", label: "Wishlist" },
                { id: "previously_owned", label: "Previously Owned" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3.5 py-1.5 border transition-colors cursor-pointer ${
                  statusFilter === f.id
                    ? "border-[#D4AF37] text-[#D4AF37]"
                    : "border-white/15 text-[#8A8A8A] hover:text-[#FFFFFF]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>

        {/* Items Grid */}
        <section>
          {collectionItems.length === 0 ? (
            <div className="p-12 border border-white/10 bg-[#080808] text-center space-y-3">
              <p className="text-base text-[#FFFFFF]">
                No items recorded in this view yet.
              </p>
              {isOwner && (
                <button
                  type="button"
                  onClick={() => setAddingItem(true)}
                  className="px-5 py-2.5 bg-[#D4AF37] text-[#000000] text-sm font-semibold cursor-pointer"
                >
                  + Add First Item
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {collectionItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="group border border-white/15 hover:border-[#D4AF37] bg-[#080808] transition-colors cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#121212] flex items-center justify-center p-5">
                    <span className="pointer-events-none absolute top-3.5 left-3.5 w-5 h-5 border-t border-l border-[#D4AF37]/70" />
                    <span className="pointer-events-none absolute bottom-3.5 right-3.5 w-5 h-5 border-b border-r border-[#D4AF37]/70" />
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#6E6E6E]">
                      ITEM PHOTO PLACEHOLDER ({item.photoCount})
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8A8A8A]">
                          {item.brand} • {item.year}
                        </span>
                        <span
                          className={`uppercase ${
                            item.status === "wishlist"
                              ? "text-[#D4AF37]"
                              : "text-[#6E6E6E]"
                          }`}
                        >
                          {item.status.replace("_", " ")}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-medium text-[#FFFFFF] group-hover:text-[#D4AF37] transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#7A7A7A]">
                        Model: {item.model}
                      </p>
                    </div>

                    {item.estimatedValue && (
                      <div className="pt-2.5 border-t border-white/10 text-xs text-[#D8D4CC]">
                        Est. Value: {item.estimatedValue}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Add Item Modal */}
      <AnimatePresence>
        {addingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            onClick={() => setAddingItem(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg border border-[#D4AF37]/70 bg-[#000000] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                  Add Item to Collection
                </span>
                <button
                  type="button"
                  onClick={() => setAddingItem(false)}
                  className="w-8 h-8 border border-white/20 text-xs text-[#FFFFFF] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddItem} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Item Name
                  </label>
                  <input
                    type="text"
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Levi's Denim Jacket"
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Brand
                    </label>
                    <input
                      type="text"
                      value={itemBrand}
                      onChange={(e) => setItemBrand(e.target.value)}
                      placeholder="Levi's"
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Model
                    </label>
                    <input
                      type="text"
                      value={itemModel}
                      onChange={(e) => setItemModel(e.target.value)}
                      placeholder="Type III"
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Year
                    </label>
                    <input
                      type="text"
                      value={itemYear}
                      onChange={(e) => setItemYear(e.target.value)}
                      placeholder="1984"
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Status
                    </label>
                    <select
                      value={itemStatus}
                      onChange={(e) =>
                        setItemStatus(e.target.value as ItemOwnershipStatus)
                      }
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    >
                      <option value="owned">Owned</option>
                      <option value="wishlist">Wishlist</option>
                      <option value="previously_owned">Previously Owned</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Acquisition Date
                    </label>
                    <input
                      type="date"
                      value={itemDate}
                      onChange={(e) => setItemDate(e.target.value)}
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Est. Value (Optional)
                    </label>
                    <input
                      type="text"
                      value={itemValue}
                      onChange={(e) => setItemValue(e.target.value)}
                      placeholder="$250"
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={itemTags}
                      onChange={(e) => setItemTags(e.target.value)}
                      placeholder="vintage, selvedge"
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#8A8A8A] mb-1.5">
                      Photo Slots
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={8}
                      value={itemPhotos}
                      onChange={(e) =>
                        setItemPhotos(Math.max(1, Number(e.target.value)))
                      }
                      className="w-full border border-white/20 bg-[#0B0B0B] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#8A8A8A] mb-1.5">
                    Notes & Provenance
                  </label>
                  <textarea
                    rows={3}
                    value={itemDesc}
                    onChange={(e) => setItemDesc(e.target.value)}
                    placeholder="Condition, history, or acquisition story..."
                    className="w-full border border-white/20 bg-[#0B0B0B] px-3.5 py-2.5 text-sm text-[#FFFFFF] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-sm font-semibold cursor-pointer"
                >
                  Save Item
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Item Detail Modal (with Multi-Photo Placeholders) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl border border-[#D4AF37]/70 bg-[#000000] p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#D4AF37]">
                    {selectedItem.status.replace("_", " ")}
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#FFFFFF]">
                    {selectedItem.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="w-8 h-8 border border-white/20 text-xs text-[#FFFFFF] cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* Multiple Photo Placeholders */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Array.from({ length: selectedItem.photoCount }).map((_, i) => (
                  <div
                    key={i}
                    className="relative aspect-square bg-[#121212] border border-white/15 flex items-center justify-center p-3"
                  >
                    <span className="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t border-l border-[#D4AF37]/70" />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r border-[#D4AF37]/70" />
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#6E6E6E]">
                      PHOTO {i + 1}
                    </span>
                  </div>
                ))}
              </div>

              {/* Item Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border border-white/10 bg-[#080808] p-4 text-xs">
                <div>
                  <div className="text-[#7A7A7A]">Brand</div>
                  <div className="mt-0.5 text-[#FFFFFF]">
                    {selectedItem.brand}
                  </div>
                </div>
                <div>
                  <div className="text-[#7A7A7A]">Model</div>
                  <div className="mt-0.5 text-[#FFFFFF]">
                    {selectedItem.model}
                  </div>
                </div>
                <div>
                  <div className="text-[#7A7A7A]">Year</div>
                  <div className="mt-0.5 text-[#FFFFFF]">
                    {selectedItem.year}
                  </div>
                </div>
                {selectedItem.acquisitionDate && (
                  <div>
                    <div className="text-[#7A7A7A]">Acquired</div>
                    <div className="mt-0.5 text-[#FFFFFF]">
                      {selectedItem.acquisitionDate}
                    </div>
                  </div>
                )}
                {selectedItem.estimatedValue && (
                  <div>
                    <div className="text-[#7A7A7A]">Estimated Value</div>
                    <div className="mt-0.5 text-[#D4AF37]">
                      {selectedItem.estimatedValue}
                    </div>
                  </div>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#A3A3A3]">
                {selectedItem.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 border border-white/15 text-[11px] text-[#8A8A8A]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {isOwner && (
                  <button
                    type="button"
                    onClick={() => {
                      removeItem(selectedItem.id);
                      setSelectedItem(null);
                    }}
                    className="px-4 py-2 border border-red-500/50 text-xs text-red-300 hover:bg-red-950/40 cursor-pointer"
                  >
                    Remove Item
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer isAuthenticated onLogout={handleLogout} />
    </div>
  );
}

export default function CollectionDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#000000] text-[#8A8A8A] flex items-center justify-center text-sm">
          Loading collection...
        </div>
      }
    >
      <CollectionDetailContent />
    </Suspense>
  );
}
