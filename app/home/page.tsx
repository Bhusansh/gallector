"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../components/Header";
import AfterLoginHero from "../components/AfterLoginHero";
import FeedSearchBar, { SearchScope } from "../components/FeedSearchBar";
import CollectionFeed, { FeedItem } from "../components/CollectionFeed";
import LoadMoreFloating from "../components/LoadMoreFloating";
import Footer from "../components/Footer";
import { useCollectorAuth } from "@/lib/supabase/useAuth";
import { useGallectorStore } from "@/lib/useGallectorStore";

const PAGE_SIZE = 8;

export default function HomeFeedPage() {
  const router = useRouter();
  const { user, loading, signOut } = useCollectorAuth();
  const { collections, items } = useGallectorStore(user?.handle);

  const [searchQuery, setSearchQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("Collections");
  const [activeCategory, setActiveCategory] = useState("Discover");
  const [activeSubcategory, setActiveSubcategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const feedItems: FeedItem[] = useMemo(() => {
    return collections
      .filter((col) => col.privacy === "public")
      .map((col) => {
        const count = items.filter((it) => it.collectionId === col.id).length;
        return {
          id: col.id,
          title: col.title,
          category: col.mainCategory,
          subcategory: col.subcategory,
          collector: col.ownerHandle,
          initials: col.ownerInitials,
          itemsCount: count,
          likes: col.likes,
        };
      });
  }, [collections, items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return feedItems.filter((item) => {
      const matchesCategory =
        activeCategory === "Discover" || item.category === activeCategory;
      if (!matchesCategory) return false;

      const matchesSub =
        activeSubcategory === "All" || item.subcategory === activeSubcategory;
      if (!matchesSub) return false;

      if (!q) return true;

      if (scope === "Collectors") {
        return item.collector.toLowerCase().includes(q);
      }
      if (scope === "Objects") {
        const matchingItem = items.some(
          (it) =>
            it.collectionId === item.id &&
            (it.name.toLowerCase().includes(q) ||
              it.brand.toLowerCase().includes(q) ||
              it.model.toLowerCase().includes(q))
        );
        return matchingItem || item.title.toLowerCase().includes(q);
      }
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.subcategory && item.subcategory.toLowerCase().includes(q)) ||
        item.collector.toLowerCase().includes(q)
      );
    });
  }, [feedItems, items, searchQuery, scope, activeCategory, activeSubcategory]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + PAGE_SIZE);
      setLoadingMore(false);
    }, 220);
  };

  const handleLogout = async () => {
    await signOut();
    router.push("/");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#8A8A8A] flex items-center justify-center text-sm">
        Loading collector archive...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F1E8]">
      <Header user={user} hideSearch />

      <main className="flex-1">
        <AfterLoginHero handle={user.handle} />
        <FeedSearchBar
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            setVisibleCount(PAGE_SIZE);
          }}
          scope={scope}
          onScopeChange={setScope}
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setVisibleCount(PAGE_SIZE);
          }}
          activeSubcategory={activeSubcategory}
          onSubcategoryChange={(sub) => {
            setActiveSubcategory(sub);
            setVisibleCount(PAGE_SIZE);
          }}
        />
        <CollectionFeed items={visibleItems} />
        <LoadMoreFloating
          hasMore={hasMore}
          loadingMore={loadingMore}
          onLoadMore={handleLoadMore}
          shownCount={visibleItems.length}
          totalCount={filteredItems.length}
        />
      </main>

      <Footer isAuthenticated onLogout={handleLogout} />
    </div>
  );
}
