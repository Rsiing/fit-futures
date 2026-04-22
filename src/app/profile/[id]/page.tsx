'use client';

import { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star, Package, MapPin, CheckCircle, Users,
  MessageCircle, ShoppingBag, Calendar,
} from 'lucide-react';
import { USERS } from '@/data/listings';
import { LISTINGS } from '@/data/listings';
import ListingCard from '@/components/ListingCard';

const TABS = ['Listings', 'Sold', 'Reviews'];

export default function ProfilePage() {
  const { id } = useParams<{ id: string }>();
  const user = USERS.find((u) => u.id === id);
  const [tab, setTab] = useState('Listings');
  const [following, setFollowing] = useState(false);

  if (!user) return notFound();

  const userListings = LISTINGS.filter((l) => l.seller.id === id);
  const activeListings = userListings.filter((l) => !l.sold);
  const soldListings = userListings.filter((l) => l.sold);

  const REVIEWS = [
    { username: 'sneaker_addict', rating: 5, text: 'Mega fast shipping, item exactly as described. Top seller!', date: '2026-04-10' },
    { username: 'hype_hunter', rating: 5, text: 'Legit, well packaged and quick. Will buy from again.', date: '2026-03-28' },
    { username: 'sole_searching', rating: 4, text: 'Good communication. Slight delay in shipping but item was perfect.', date: '2026-03-12' },
  ];

  const isOwnProfile = id === 'u1';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Profile header */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 mb-8">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-[#2a2a2a] border-2 border-[#2a2a2a]">
              <Image
                src={user.avatar}
                alt={user.username}
                width={80}
                height={80}
                className="object-cover"
              />
            </div>
            {user.verified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#00FF40] flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-[#111]" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-xl font-bold text-white">@{user.username}</h1>
                <div className="flex items-center gap-3 mt-1 text-xs text-[#555] flex-wrap">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {user.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Joined {new Date(user.joinedDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
              {!isOwnProfile ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => setFollowing(!following)}
                    className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
                      following
                        ? 'bg-[#1a1a1a] border border-[#2a2a2a] text-[#aaa] hover:border-red-400/50 hover:text-red-400'
                        : 'bg-[#00FF40] text-[#111] hover:bg-[#00e639]'
                    }`}
                  >
                    {following ? 'Following' : 'Follow'}
                  </button>
                  <Link
                    href="/messages"
                    className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] text-white hover:border-[#00FF40]/50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> Message
                  </Link>
                </div>
              ) : (
                <Link
                  href="/sell"
                  className="text-sm font-semibold px-4 py-2 rounded-full bg-[#00FF40] text-[#111] hover:bg-[#00e639] transition-colors"
                >
                  + List Item
                </Link>
              )}
            </div>

            <p className="text-sm text-[#aaa] mt-3 leading-relaxed">{user.bio}</p>

            {/* Stats */}
            <div className="flex gap-6 mt-4 pt-4 border-t border-[#2a2a2a]">
              {[
                { icon: Package, value: user.totalSales, label: 'Sales' },
                { icon: Star, value: `${user.rating}★`, label: `${user.reviewCount} reviews` },
                { icon: Users, value: user.followers + (following ? 1 : 0), label: 'Followers' },
                { icon: ShoppingBag, value: activeListings.length, label: 'Active' },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-lg font-bold text-white">{value}</p>
                  <p className="text-[10px] text-[#555]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === t ? 'bg-[#00FF40] text-[#111]' : 'text-[#555] hover:text-white'
            }`}
          >
            {t}
            {t === 'Listings' && activeListings.length > 0 && (
              <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${tab === t ? 'bg-[#111]/20' : 'bg-[#2a2a2a]'}`}>
                {activeListings.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'Listings' && (
        activeListings.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {activeListings.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-3xl mb-3">🛍️</p>
            <p className="text-[#555] text-sm">No active listings</p>
          </div>
        )
      )}

      {tab === 'Sold' && (
        soldListings.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {soldListings.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-3xl mb-3">📦</p>
            <p className="text-[#555] text-sm">No sold items yet</p>
          </div>
        )
      )}

      {tab === 'Reviews' && (
        <div className="space-y-4">
          {/* Rating summary */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-5 flex items-center gap-6 mb-6">
            <div className="text-center">
              <p className="text-5xl font-bold text-white">{user.rating}</p>
              <div className="flex gap-0.5 mt-1 justify-center">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s <= Math.round(user.rating) ? 'fill-[#FFA500] text-[#FFA500]' : 'text-[#2a2a2a]'}`}
                  />
                ))}
              </div>
              <p className="text-xs text-[#555] mt-1">{user.reviewCount} reviews</p>
            </div>
            <div className="flex-1 space-y-1.5">
              {[5, 4, 3, 2, 1].map((stars) => {
                const pct = stars === 5 ? 78 : stars === 4 ? 15 : stars === 3 ? 5 : 2;
                return (
                  <div key={stars} className="flex items-center gap-2">
                    <span className="text-xs text-[#555] w-2">{stars}</span>
                    <Star className="w-3 h-3 fill-[#FFA500] text-[#FFA500]" />
                    <div className="flex-1 h-1.5 bg-[#2a2a2a] rounded-full overflow-hidden">
                      <div className="h-full bg-[#FFA500] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-[10px] text-[#555] w-6">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {REVIEWS.map((review, i) => (
            <div key={i} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center text-xs font-bold text-white">
                    {review.username[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-white">@{review.username}</span>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${s <= review.rating ? 'fill-[#FFA500] text-[#FFA500]' : 'text-[#2a2a2a]'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-[#aaa]">{review.text}</p>
              <p className="text-[11px] text-[#444] mt-2">
                {new Date(review.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
