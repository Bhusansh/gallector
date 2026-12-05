"use client";

import { MAIN_CATEGORIES } from "@/lib/gallectorData";

export type SearchScope = "Collections" | "Objects" | "Collectors";

interface FeedSearchBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  scope: SearchScope;
  onScopeChange: (scope: SearchScope) => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  activeSubcategory: string;
  onSubcategoryChange: (subcategory: string) => void;
}

export default function FeedSearchBar({
  searchQuery,
  onSearchChange,
  scope,
  onScopeChange,
  activeCategory,
  onCategoryChange,
  activeSubcategory,
  onSubcategoryChange,
}: FeedSearchBarProps) {
  const selectedCategoryDef = MAIN_CATEGORIES.find(
    (cat) => cat.name === activeCategory
  );

  return (
    <section className="bg-[#000000] py-4 sm:py-6">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 space-y-5">
        {/* Centered Dribbble-style Search Bar */}
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center border border-white/20 bg-[#0B0B0B] focus-within:border-[#D4AF37] transition-colors">
            <span className="pl-4 pr-2.5 text-[#8A8A8A]" aria-hidden="true">
              <svg
                width="16"
                height="16"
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
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={`Search ${scope.toLowerCase()}...`}
              aria-label="Search feed"
              className="w-full bg-transparent py-3.5 pr-3 text-sm text-[#FFFFFF] placeholder:text-[#6E6E6E] focus:outline-none"
            />

            <select
              value={scope}
              onChange={(e) => onScopeChange(e.target.value as SearchScope)}
              aria-label="Search scope"
              className="border-l border-white/15 bg-[#0B0B0B] px-3.5 py-3.5 text-xs text-[#D8D4CC] focus:outline-none cursor-pointer"
            >
              <option value="Collections">Collections</option>
              <option value="Objects">Objects</option>
              <option value="Collectors">Collectors</option>
            </select>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("feed");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-5 py-3.5 bg-[#D4AF37] hover:bg-[#E5C24F] text-[#000000] text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </div>
        </div>

        {/* 14 Main Categories Filter Strip */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              onCategoryChange("Discover");
              onSubcategoryChange("All");
            }}
            className={`shrink-0 px-4 py-2 text-xs font-medium transition-colors cursor-pointer border ${
              activeCategory === "Discover"
                ? "bg-[#D4AF37] border-[#D4AF37] text-[#000000]"
                : "bg-[#080808] border-white/15 text-[#9A9A9A] hover:border-white/35 hover:text-[#FFFFFF]"
            }`}
          >
            Discover
          </button>

          {MAIN_CATEGORIES.map((category) => {
            const active = activeCategory === category.name;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  onCategoryChange(category.name);
                  onSubcategoryChange("All");
                }}
                className={`shrink-0 px-4 py-2 text-xs font-medium transition-colors cursor-pointer border ${
                  active
                    ? "bg-[#D4AF37] border-[#D4AF37] text-[#000000]"
                    : "bg-[#080808] border-white/15 text-[#9A9A9A] hover:border-white/35 hover:text-[#FFFFFF]"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Level 2 Subcategories when a Main Category is selected */}
        {selectedCategoryDef && (
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-[11px] uppercase tracking-wider text-[#6E6E6E] mr-1 shrink-0">
              Subcategory:
            </span>
            <button
              type="button"
              onClick={() => onSubcategoryChange("All")}
              className={`shrink-0 px-3 py-1 text-[11px] border transition-colors cursor-pointer ${
                activeSubcategory === "All"
                  ? "border-[#D4AF37] text-[#D4AF37]"
                  : "border-white/15 text-[#8A8A8A] hover:text-[#FFFFFF]"
              }`}
            >
              All
            </button>
            {selectedCategoryDef.subcategories.map((sub) => {
              const active = activeSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => onSubcategoryChange(sub)}
                  className={`shrink-0 px-3 py-1 text-[11px] border transition-colors cursor-pointer ${
                    active
                      ? "border-[#D4AF37] text-[#D4AF37]"
                      : "border-white/15 text-[#8A8A8A] hover:text-[#FFFFFF]"
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
