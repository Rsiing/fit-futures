'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart, Share2, Shield, MessageCircle, Star, ChevronLeft,
  Eye, Package, MapPin, Clock, CheckCircle, AlertCircle,
} from 'lucide-react';
import { LISTINGS } from '@/data/listings';
import { Condition } from '@/types';
import ListingCard from '@/components/ListingCard';

const CONDITION_DETAIL: Record<Condition, { label: string; desc: string; color: string }> = {
  new: { label: 'New with tags', desc: 'Unworn, original tags attached', color: 'text-[#00FF40]' },
  'like-new': { label: 'Like new', desc: 'Worn once or twice, no visible wear', color: 'text-[#7DF9FF]' },
  good: { label: 'Good', desc: 'Gently used with minor signs of wear', color: 'text-[#FFA500]' },
  fair: { label: 'Fair', desc: 'Visible wear, priced accordingly', color: 'text-[#aaa]' },
};

export default function ListingPage() {
  const { id } = useParams<{ id: string }>();
  const listing = LISTINGS.find((l) => l.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const [offerMode, setOfferMode] = useState(false);
  const [offerValue, setOfferValue] = useState('');
  const [offerSent, setOfferSent] = useState(false);
  const [buyConfirm, setBuyConfirm] = useState(false);

  if (!listing) return notFound();

  const cond = CONDITION_DETAIL[listing.condition];
  const similar = LISTINGS.filter(
    (l) => l.id !== listing.id && (l.category === listing.category || l.brand === listing.brand) && !l.sold
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Back */}
      <Link
        href="/marketplace"
        className="inline-flex items-center gap-1.5 text-sm text-[#555] hover:text-white mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Back to Browse
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Image gallery */}
        <div className="space-y-3">
          <div className="relative aspect-square bg-[#0f0f0f] rounded-2xl overflow-hidden">
            <Image
              src={listing.images[activeImage]}
              alt={listing.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {listing.sold && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-bold text-2xl tracking-widest uppercase">Sold</span>
              </div>
            )}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button
                onClick={() => setLiked(!liked)}
                className="p-2.5 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80"
              >
                <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
              </button>
              <button className="p-2.5 rounded-full bg-black/60 backdrop-blur-sm hover:bg-black/80">
                <Share2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
          {listing.images.length > 1 && (
            <div className="flex gap-2">
              {listing.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors flex-shrink-0 ${
                    activeImage === i ? 'border-[#00FF40]' : 'border-[#2a2a2a]'
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          {/* Brand + title */}
          <p className="text-sm font-bold text-[#00FF40] uppercase tracking-widest mb-1">{listing.brand}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-3">{listing.title}</h1>

          {/* Stats row */}
          <div className="flex gap-4 text-xs text-[#555] mb-4">
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" /> {listing.likes + (liked ? 1 : 0)} likes
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {listing.views} views
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Listed {listing.listedDate}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-4xl font-bold text-white">£{listing.price}</span>
            {listing.originalPrice && (
              <span className="text-lg text-[#444] line-through">£{listing.originalPrice}</span>
            )}
            {listing.originalPrice && (
              <span className="text-sm font-semibold text-[#00FF40]">
                +{Math.round(((listing.price - listing.originalPrice) / listing.originalPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Key info */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3">
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-1">Size</p>
              <p className="text-sm font-semibold text-white">{listing.size}</p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3">
              <p className="text-[10px] uppercase tracking-widest text-[#555] mb-1">Condition</p>
              <p className={`text-sm font-semibold ${cond.color}`}>{cond.label}</p>
            </div>
            {listing.colorway && (
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3">
                <p className="text-[10px] uppercase tracking-widest text-[#555] mb-1">Colorway</p>
                <p className="text-sm font-semibold text-white">{listing.colorway}</p>
              </div>
            )}
            {listing.sku && (
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3">
                <p className="text-[10px] uppercase tracking-widest text-[#555] mb-1">Style Code</p>
                <p className="text-sm font-semibold text-white font-mono">{listing.sku}</p>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Description</h3>
            <p className="text-sm text-[#aaa] leading-relaxed">{listing.description}</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {listing.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] text-[#555] bg-[#1a1a1a] border border-[#2a2a2a] px-2.5 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          {!listing.sold ? (
            <div className="space-y-3 mt-auto">
              {buyConfirm ? (
                <div className="bg-[#00FF40]/10 border border-[#00FF40]/30 rounded-xl p-4 text-center">
                  <CheckCircle className="w-6 h-6 text-[#00FF40] mx-auto mb-2" />
                  <p className="text-white font-semibold text-sm mb-1">Order placed!</p>
                  <p className="text-xs text-[#555]">The seller has been notified. You&apos;ll receive confirmation shortly.</p>
                </div>
              ) : (
                <button
                  onClick={() => setBuyConfirm(true)}
                  className="w-full bg-[#00FF40] hover:bg-[#00e639] text-[#111] font-bold py-3.5 rounded-xl transition-colors"
                >
                  Buy Now — £{listing.price}
                </button>
              )}

              {offerSent ? (
                <div className="flex items-center gap-2 justify-center text-sm text-[#00FF40]">
                  <CheckCircle className="w-4 h-4" /> Offer sent!
                </div>
              ) : offerMode ? (
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555] text-sm">£</span>
                    <input
                      type="number"
                      placeholder="Your offer"
                      value={offerValue}
                      onChange={(e) => setOfferValue(e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-7 pr-3 py-3 text-sm text-white focus:outline-none focus:border-[#00FF40]"
                    />
                  </div>
                  <button
                    onClick={() => { if (offerValue) setOfferSent(true); }}
                    className="px-5 bg-[#1a1a1a] border border-[#00FF40]/50 text-[#00FF40] rounded-xl text-sm font-semibold hover:bg-[#00FF40]/10"
                  >
                    Send
                  </button>
                  <button
                    onClick={() => setOfferMode(false)}
                    className="px-4 bg-[#1a1a1a] border border-[#2a2a2a] text-[#555] rounded-xl text-sm hover:text-white"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => setOfferMode(true)}
                    className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00FF40]/50 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                  >
                    Make Offer
                  </button>
                  <Link
                    href="/messages"
                    className="flex items-center gap-2 px-5 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00FF40]/50 text-white py-3 rounded-xl transition-colors text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 justify-center py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl">
              <AlertCircle className="w-4 h-4 text-[#555]" />
              <span className="text-sm text-[#555]">This item has been sold</span>
            </div>
          )}

          {/* Buyer protection */}
          <div className="flex items-center gap-2 mt-4 text-xs text-[#555]">
            <Shield className="w-4 h-4 text-[#00FF40]" />
            <span>Protected by FitFutures Buyer Guarantee</span>
          </div>
        </div>
      </div>

      {/* Seller card */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-5 mb-12">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[#555] mb-4">Seller</h2>
        <div className="flex items-start gap-4">
          <Link href={`/profile/${listing.seller.id}`}>
            <div className="w-14 h-14 rounded-full overflow-hidden bg-[#2a2a2a] flex-shrink-0 border-2 border-[#2a2a2a] hover:border-[#00FF40] transition-colors">
              <Image
                src={listing.seller.avatar}
                alt={listing.seller.username}
                width={56}
                height={56}
                className="object-cover"
              />
            </div>
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Link
                href={`/profile/${listing.seller.id}`}
                className="font-bold text-white hover:text-[#00FF40] transition-colors"
              >
                @{listing.seller.username}
              </Link>
              {listing.seller.verified && (
                <span className="flex items-center gap-1 text-[10px] text-[#00FF40] border border-[#00FF40]/30 bg-[#00FF40]/10 px-2 py-0.5 rounded-full">
                  <CheckCircle className="w-2.5 h-2.5" /> Verified
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-[#555]">
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#FFA500] text-[#FFA500]" />
                {listing.seller.rating} ({listing.seller.reviewCount})
              </span>
              <span className="flex items-center gap-1">
                <Package className="w-3 h-3" /> {listing.seller.totalSales} sales
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {listing.seller.location}
              </span>
            </div>
            <p className="text-xs text-[#666] mt-1.5 line-clamp-1">{listing.seller.bio}</p>
          </div>
          <Link
            href={`/profile/${listing.seller.id}`}
            className="text-xs text-[#00FF40] border border-[#00FF40]/30 px-3 py-1.5 rounded-full hover:bg-[#00FF40]/10 transition-colors flex-shrink-0"
          >
            View Profile
          </Link>
        </div>
      </div>

      {/* Similar items */}
      {similar.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-5">You might also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {similar.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
