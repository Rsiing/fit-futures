'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, Eye } from 'lucide-react';
import { Listing, Condition } from '@/types';
import { useState } from 'react';

const CONDITION_LABEL: Record<Condition, string> = {
  new: 'New',
  'like-new': 'Like New',
  good: 'Good',
  fair: 'Fair',
};

const CONDITION_COLOR: Record<Condition, string> = {
  new: 'text-[#00FF40] border-[#00FF40]/40 bg-[#00FF40]/10',
  'like-new': 'text-[#7DF9FF] border-[#7DF9FF]/40 bg-[#7DF9FF]/10',
  good: 'text-[#FFA500] border-[#FFA500]/40 bg-[#FFA500]/10',
  fair: 'text-[#aaa] border-[#aaa]/40 bg-[#aaa]/10',
};

interface Props {
  listing: Listing;
  compact?: boolean;
}

export default function ListingCard({ listing, compact = false }: Props) {
  const [liked, setLiked] = useState(false);

  return (
    <Link href={`/listings/${listing.id}`} className="group block">
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#00FF40]/40 transition-all duration-200 hover:shadow-lg hover:shadow-[#00FF40]/5">
        {/* Image */}
        <div className={`relative ${compact ? 'h-44' : 'h-56 sm:h-64'} bg-[#0f0f0f] overflow-hidden`}>
          <Image
            src={listing.images[0]}
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {listing.sold && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-bold text-lg tracking-widest uppercase">Sold</span>
            </div>
          )}
          {/* Like button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </button>
          {/* Condition badge */}
          <div className="absolute top-2.5 left-2.5">
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${CONDITION_COLOR[listing.condition]}`}
            >
              {CONDITION_LABEL[listing.condition]}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <p className="text-[11px] text-[#00FF40] font-semibold uppercase tracking-wider mb-0.5 truncate">
            {listing.brand}
          </p>
          <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 mb-2">
            {listing.title}
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-white">£{listing.price}</span>
              {listing.originalPrice && (
                <span className="text-xs text-[#555] line-through ml-1.5">£{listing.originalPrice}</span>
              )}
            </div>
            <span className="text-xs text-[#555] bg-[#222] px-2 py-0.5 rounded-full">{listing.size}</span>
          </div>
          {!compact && (
            <div className="flex items-center gap-3 mt-2 pt-2 border-t border-[#2a2a2a]">
              <span className="flex items-center gap-1 text-[11px] text-[#555]">
                <Heart className="w-3 h-3" /> {listing.likes + (liked ? 1 : 0)}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[#555]">
                <Eye className="w-3 h-3" /> {listing.views}
              </span>
              <span className="ml-auto text-[11px] text-[#555]">@{listing.seller.username}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
