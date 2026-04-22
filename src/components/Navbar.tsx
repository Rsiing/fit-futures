'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, ShoppingBag, MessageCircle, User, Menu, X, Bell, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchValue.trim()) {
      router.push(`/marketplace?q=${encodeURIComponent(searchValue.trim())}`);
      setMenuOpen(false);
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-[#111] border-b border-[#2a2a2a] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-[#00FF40]">Fit</span>
            <span className="text-white">Futures</span>
          </span>
        </Link>

        {/* Search bar – desktop */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666] w-4 h-4" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search brands, sneakers, apparel…"
            className="w-full bg-[#1e1e1e] border border-[#2a2a2a] rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#00FF40] transition-colors"
          />
        </form>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1 ml-auto">
          <Link
            href="/marketplace"
            className="text-sm text-[#aaa] hover:text-white px-3 py-2 rounded-lg hover:bg-[#1e1e1e] transition-colors"
          >
            Browse
          </Link>
          <Link
            href="/sell"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#111] bg-[#00FF40] hover:bg-[#00e639] px-4 py-2 rounded-full transition-colors ml-1"
          >
            <Plus className="w-3.5 h-3.5" />
            Sell
          </Link>
          <Link href="/messages" className="relative p-2 rounded-lg hover:bg-[#1e1e1e] transition-colors ml-1">
            <MessageCircle className="w-5 h-5 text-[#aaa]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#00FF40] rounded-full" />
          </Link>
          <Link href="/notifications" className="p-2 rounded-lg hover:bg-[#1e1e1e] transition-colors">
            <Bell className="w-5 h-5 text-[#aaa]" />
          </Link>
          <Link href="/profile/u1" className="p-2 rounded-lg hover:bg-[#1e1e1e] transition-colors">
            <User className="w-5 h-5 text-[#aaa]" />
          </Link>
        </div>

        {/* Mobile: sell + hamburger */}
        <div className="flex md:hidden items-center gap-2 ml-auto">
          <Link
            href="/sell"
            className="flex items-center gap-1 text-xs font-semibold text-[#111] bg-[#00FF40] px-3 py-1.5 rounded-full"
          >
            <Plus className="w-3 h-3" />
            Sell
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg hover:bg-[#1e1e1e] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#111] border-t border-[#2a2a2a] px-4 pb-4 pt-3 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666] w-4 h-4" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search brands, sneakers, apparel…"
              className="w-full bg-[#1e1e1e] border border-[#2a2a2a] rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#00FF40]"
            />
          </form>
          <div className="flex flex-col gap-1">
            {[
              { href: '/marketplace', label: 'Browse', icon: ShoppingBag },
              { href: '/messages', label: 'Messages', icon: MessageCircle },
              { href: '/notifications', label: 'Notifications', icon: Bell },
              { href: '/profile/u1', label: 'My Profile', icon: User },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#1e1e1e] text-[#ccc] hover:text-white transition-colors"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
