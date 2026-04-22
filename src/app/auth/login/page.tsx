'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLoggedIn(true);
    }, 1200);
  }

  if (loggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-5xl mb-4">✅</p>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome back!</h2>
          <p className="text-[#555] mb-6">You&apos;re now logged in.</p>
          <Link href="/marketplace" className="bg-[#00FF40] text-[#111] font-bold px-8 py-3 rounded-full hover:bg-[#00e639] transition-colors inline-block">
            Browse Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-1">
            <span className="text-[#00FF40]">Fit</span>
            <span className="text-white">Futures</span>
          </h1>
          <p className="text-[#555] text-sm">Sign in to your account</p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#111] border border-[#2a2a2a] rounded-xl px-4 pr-10 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555] hover:text-white"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-1.5">
                <a href="#" className="text-xs text-[#00FF40] hover:underline">Forgot password?</a>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#00FF40] hover:bg-[#00e639] disabled:opacity-60 text-[#111] font-bold py-3 rounded-xl transition-colors mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-[#111]/40 border-t-[#111] rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2a2a2a]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#1a1a1a] px-3 text-xs text-[#444]">or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {['Google', 'Apple'].map((provider) => (
              <button
                key={provider}
                className="flex items-center justify-center gap-2 bg-[#111] border border-[#2a2a2a] hover:border-[#00FF40]/50 text-white text-sm font-semibold py-3 rounded-xl transition-colors"
              >
                {provider === 'Google' ? '🌐' : '🍎'} {provider}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-[#555] mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="text-[#00FF40] hover:underline font-semibold">
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}
