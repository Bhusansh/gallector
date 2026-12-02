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

const ALL_FEED_ITEMS: FeedItem[] = [
  {
    id: "f1",
    title: "Industrial Rangefinders & Lenses",
    category: "Cameras & Tech",
    collector: "m_leica_archive",
    initials: "ML",
    itemsCount: 64,
    likes: 128,
  },
  {
    id: "f2",
    title: "1:64 Diecast Grand Prix Legends",
    category: "Vehicles",
    collector: "apex_miniatures",
    initials: "AM",
    itemsCount: 218,
    likes: 94,
  },
  {
    id: "f3",
    title: "Commonwealth Silver & Mint Errors",
    category: "Coins & Currency",
    collector: "numisma_vault",
    initials: "NV",
    itemsCount: 112,
    likes: 76,
  },
  {
    id: "f4",
    title: "Mechanical Chronograph Field Watches",
    category: "Watches",
    collector: "calibre_notes",
    initials: "CN",
    itemsCount: 29,
    likes: 152,
  },
  {
    id: "f5",
    title: "First-Edition Architectural Monographs",
    category: "Books",
    collector: "folio_press",
    initials: "FP",
    itemsCount: 83,
    likes: 110,
  },
  {
    id: "f6",
    title: "Early Brick Phones & Prototypes",
    category: "Cameras & Tech",
    collector: "signal_museum",
    initials: "SM",
    itemsCount: 47,
    likes: 88,
  },
  {
    id: "f7",
    title: "Devonian Trilobites & Crystal Strata",
    category: "Nature & Fossils",
    collector: "strata_keeper",
    initials: "SK",
    itemsCount: 95,
    likes: 141,
  },
  {
    id: "f8",
    title: "Grandfather’s Maritime Instruments",
    category: "Family Legacy",
    collector: "harbor_heirloom",
    initials: "HH",
    itemsCount: 36,
    likes: 163,
  },
  {
    id: "f9",
    title: "1980s Diecast Robots & Tin Toys",
    category: "Toys & Figures",
    collector: "mecha_vault",
    initials: "MV",
    itemsCount: 54,
    likes: 67,
  },
  {
    id: "f10",
    title: "Japanese Railway Models N-Scale",
    category: "Vehicles",
    collector: "ekiden_tracks",
    initials: "ET",
    itemsCount: 132,
    likes: 82,
  },
  {
    id: "f11",
    title: "Pre-War Banknotes & Postal Covers",
    category: "Coins & Currency",
    collector: "stamp_folio",
    initials: "SF",
    itemsCount: 175,
    likes: 59,
  },
  {
    id: "f12",
    title: "Analog Synthesizers & Tape Decks",
    category: "Cameras & Tech",
    collector: "oscillator_room",
    initials: "OR",
    itemsCount: 22,
    likes: 119,
  },
  {
    id: "f13",
    title: "Signed Science Fiction Hardcovers",
    category: "Books",
    collector: "nebula_shelf",
    initials: "NS",
    itemsCount: 68,
    likes: 105,
  },
  {
    id: "f14",
    title: "Diver Bezels & Vintage Tool Watches",
    category: "Watches",
    collector: "deep_dial",
    initials: "DD",
    itemsCount: 41,
    likes: 134,
  },
  {
    id: "f15",
    title: "Baltic Amber & Botanical Specimens",
    category: "Nature & Fossils",
    collector: "herbarium_lab",
    initials: "HL",
    itemsCount: 79,
    likes: 91,
  },
  {
    id: "f16",
    title: "Handwritten Family Recipe Books",
    category: "Family Legacy",
    collector: "hearth_archive",
    initials: "HA",
    itemsCount: 19,
    likes: 147,
  },
];

const PAGE_SIZE = 8;

export default function HomeFeedPage() {
  const router = useRouter();
  const { user, loading, signOut } = useCollectorAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("Collections");
  const [activeCategory, setActiveCategory] = useState("Discover");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_FEED_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "Discover" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      if (scope === "Collectors") {
        return item.collector.toLowerCase().includes(q);
      }
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.collector.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, scope, activeCategory]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + PAGE_SIZE);
      setLoadingMore(false);
    }, 250);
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
