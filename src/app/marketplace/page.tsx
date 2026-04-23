'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react';
import { LISTINGS, BRANDS, CONDITIONS } from '@/data/listings';
import { Category, Condition } from '@/types';
import ListingCard from '@/components/ListingCard';
import { Suspense } from 'react';

const CATEGORIES: { value: Category | 'all'; label: string; emoji: string }[] = [
  { value: 'all', label: 'All', emoji: '🔥' },
  { value: 'sneakers', label: 'Sneakers', emoji: '👟' },
  { value: 'hoodies', label: 'Hoodies', emoji: '🧥' },
  { value: 'tees', label: 'Tees', emoji: '👕' },
  { value: 'jackets', label: 'Jackets', emoji: '🧤' },
  { value: 'pants', label: 'Pants', emoji: '👖' },
  { value: 'accessories', label: 'Accessories', emoji: '🧢' },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Liked' },
];

function MarketplaceContent() {
  const params = useSearchParams();
  const initialCategory = (params.get('category') as Category) || 'all';
  const initialBrand = params.get('brand') || '';
  const initialQ = params.get('q') || '';

  const [search, setSearch] = useState(initialQ);
  const [category, setCategory] = useState<Category | 'all'>(initialCategory as Category | 'all');
  const [selectedBrands, setSelectedBrands] = useState<string[]>(initialBrand ? [initialBrand] : []);
  const [selectedConditions, setSelectedConditions] = useState<Condition[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('newest');
  const [filtersOpen, setFiltersOpen] = useState(false);

  function toggleBrand(b: string) {
    setSelectedBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  }

  function toggleCondition(c: Condition) {
    setSelectedConditions((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  const filtered = useMemo(() => {
    let results = LISTINGS.filter((l) => !l.sold);

    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.brand.toLowerCase().includes(q) ||
          l.tags.some((t) => t.includes(q))
      );
    }

    if (category !== 'all') {
      results = results.filter((l) => l.category === category);
    }

    if (selectedBrands.length > 0) {
      results = results.filter((l) =>
        selectedBrands.some((b) => l.brand.toLowerCase().includes(b.toLowerCase()))
      );
    }

    if (selectedConditions.length > 0) {
      results = results.filter((l) => selectedConditions.includes(l.condition));
    }

    if (minPrice) results = results.filter((l) => l.price >= Number(minPrice));
    if (maxPrice) results = results.filter((l) => l.price <= Number(maxPrice));

    if (sort === 'price-asc') results.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') results.sort((a, b) => b.price - a.price);
    else if (sort === 'popular') results.sort((a, b) => b.likes - a.likes);
    else results.sort((a, b) => new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime());

    return results;
  }, [search, category, selectedBrands, selectedConditions, minPrice, maxPrice, sort]);

  const activeFilterCount =
    selectedBrands.length +
    selectedConditions.length +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0);

  function clearFilters() {
    setSelectedBrands([]);
    setSelectedConditions([]);
    setMinPrice('');
    setMaxPrice('');
  }

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Condition */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Condition</h3>
        <div className="space-y-2">
          {CONDITIONS.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedConditions.includes(value as Condition)}
                onChange={() => toggleCondition(value as Condition)}
                className="accent-[#00FF40] w-4 h-4"
              />
              <span className="text-sm text-[#aaa] group-hover:text-white transition-colors">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Price (£)</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00FF40] placeholder-[#444]"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00FF40] placeholder-[#444]"
          />
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Brands</h3>
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="accent-[#00FF40] w-4 h-4"
              />
              <span className="text-sm text-[#aaa] group-hover:text-white transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="w-full text-sm text-[#ff4444] border border-[#ff4444]/30 rounded-lg py-2 hover:bg-[#ff4444]/10 transition-colors"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Browse</h1>
        <p className="text-sm text-[#555]">{filtered.length} items available</p>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold flex-shrink-0 transition-colors ${
              category === cat.value
                ? 'bg-[#00FF40] text-[#111]'
                : 'bg-[#1a1a1a] border border-[#2a2a2a] text-[#aaa] hover:border-[#00FF40]/50 hover:text-white'
            }`}
          >
            <span>{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search + sort bar */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555] w-4 h-4" />
          <input
            type="text"
            placeholder="Search listings…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-full pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] transition-colors"
          />
        </div>
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="appearance-none bg-[#1a1a1a] border border-[#2a2a2a] rounded-full pl-4 pr-8 py-2.5 text-sm text-white focus:outline-none focus:border-[#00FF40] cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#555] pointer-events-none" />
        </div>
        {/* Mobile filter toggle */}
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className={`lg:hidden flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
            activeFilterCount > 0
              ? 'bg-[#00FF40]/10 border-[#00FF40]/50 text-[#00FF40]'
              : 'bg-[#1a1a1a] border-[#2a2a2a] text-[#aaa]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeFilterCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#00FF40] text-[#111] text-[10px] flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <FilterPanel />
        </aside>

        {/* Mobile filter drawer */}
        {filtersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/60" onClick={() => setFiltersOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-72 bg-[#111] border-l border-[#2a2a2a] p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-white">Filters</h2>
                <button onClick={() => setFiltersOpen(false)}>
                  <X className="w-5 h-5 text-[#aaa]" />
                </button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-white font-semibold mb-2">No items found</p>
              <p className="text-sm text-[#555]">Try adjusting your filters or search</p>
              <button
                onClick={clearFilters}
                className="mt-4 text-sm text-[#00FF40] hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense>
      <MarketplaceContent />
    </Suspense>
  );
}
