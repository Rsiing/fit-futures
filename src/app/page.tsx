import Link from 'next/link';
import { ArrowRight, Shield, Zap, TrendingUp, Star, ChevronRight } from 'lucide-react';
import { LISTINGS } from '@/data/listings';
import ListingCard from '@/components/ListingCard';

const CATEGORIES = [
  { label: 'Sneakers', value: 'sneakers', emoji: '👟', count: '2.4k' },
  { label: 'Hoodies', value: 'hoodies', emoji: '🧥', count: '1.1k' },
  { label: 'Tees', value: 'tees', emoji: '👕', count: '3.2k' },
  { label: 'Jackets', value: 'jackets', emoji: '🧤', count: '890' },
  { label: 'Pants', value: 'pants', emoji: '👖', count: '640' },
  { label: 'Accessories', value: 'accessories', emoji: '🧢', count: '1.8k' },
];

const TRENDING_BRANDS = [
  'Supreme', 'Palace', 'BAPE', 'Off-White', 'Stone Island',
  'Stussy', 'Corteiz', 'Represent', 'Carhartt WIP', 'Kith',
];

const FEATURED = LISTINGS.slice(0, 4);
const NEW_IN = LISTINGS.slice(4, 8);

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0d0d0d] border-b border-[#1e1e1e]">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#00FF40]/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 right-0 w-80 h-80 bg-[#00FF40]/3 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#00FF40] border border-[#00FF40]/30 bg-[#00FF40]/10 px-3 py-1 rounded-full mb-6">
            <Zap className="w-3 h-3" />
            The Streetwear Marketplace
          </span>

          <h1 className="text-5xl sm:text-7xl font-bold leading-none mb-4 tracking-tight">
            <span className="text-[#00FF40]">Cop.</span>{' '}
            <span className="text-white">Sell.</span>{' '}
            <span className="text-[#666]">Repeat.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#666] max-w-xl mb-8 leading-relaxed">
            Buy and sell authentic streetwear and sneakers. From Supreme box logos to Jordan 1s — find
            your grail or flip your collection.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none sm:justify-center">
            <Link
              href="/marketplace"
              className="flex items-center justify-center gap-2 bg-[#00FF40] hover:bg-[#00e639] text-[#111] font-bold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              Start Shopping <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/sell"
              className="flex items-center justify-center gap-2 bg-[#1a1a1a] hover:bg-[#222] border border-[#2a2a2a] text-white font-semibold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              List an Item
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-[#1e1e1e] w-full max-w-lg justify-center">
            {[
              { value: '50k+', label: 'Listings' },
              { value: '12k+', label: 'Sellers' },
              { value: '4.9★', label: 'Avg Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-[#555] mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending brands ticker */}
      <div className="bg-[#00FF40] py-2.5 overflow-hidden">
        <div className="flex gap-8 animate-none whitespace-nowrap">
          {[...TRENDING_BRANDS, ...TRENDING_BRANDS].map((brand, i) => (
            <Link
              key={i}
              href={`/marketplace?brand=${encodeURIComponent(brand)}`}
              className="text-[#111] text-xs font-bold uppercase tracking-widest hover:opacity-70 flex-shrink-0 flex items-center gap-3"
            >
              {brand}
              {i < TRENDING_BRANDS.length * 2 - 1 && <span className="opacity-30">•</span>}
            </Link>
          ))}
        </div>
      </div>

      {/* Category grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Shop by Category</h2>
          <Link href="/marketplace" className="flex items-center gap-1 text-sm text-[#00FF40] hover:underline">
            See all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.value}
              href={`/marketplace?category=${cat.value}`}
              className="flex flex-col items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl py-5 px-2 hover:border-[#00FF40]/50 hover:bg-[#1e1e1e] transition-all group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className="text-xs font-semibold text-white">{cat.label}</span>
              <span className="text-[10px] text-[#555]">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured listings */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#00FF40]" />
            <h2 className="text-xl font-bold text-white">Most Wanted</h2>
          </div>
          <Link href="/marketplace" className="flex items-center gap-1 text-sm text-[#00FF40] hover:underline">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {FEATURED.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* New in */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#00FF40]" />
            <h2 className="text-xl font-bold text-white">Just Dropped</h2>
          </div>
          <Link href="/marketplace?sort=newest" className="flex items-center gap-1 text-sm text-[#00FF40] hover:underline">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {NEW_IN.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Trust signals */}
      <section className="border-y border-[#1e1e1e] bg-[#0d0d0d] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Buyer Protection',
                desc: 'Every purchase is covered. If your item isn\'t as described, we\'ve got you.',
              },
              {
                icon: Star,
                title: 'Verified Sellers',
                desc: 'Top sellers earn verified badges through consistent 5-star transactions.',
              },
              {
                icon: Zap,
                title: 'Fast Shipping',
                desc: 'Most sellers dispatch within 24h. Track your order from sale to doorstep.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#00FF40]/10 border border-[#00FF40]/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#00FF40]" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm mb-1">{title}</h3>
                  <p className="text-xs text-[#555] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Got heat in your wardrobe?
        </h2>
        <p className="text-[#555] mb-8 max-w-md mx-auto">
          Turn your stash into cash. Listing takes 2 minutes and it&apos;s free to sign up.
        </p>
        <Link
          href="/sell"
          className="inline-flex items-center gap-2 bg-[#00FF40] hover:bg-[#00e639] text-[#111] font-bold px-10 py-4 rounded-full transition-colors"
        >
          Start Selling <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </main>
  );
}
