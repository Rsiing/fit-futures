'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react';

export default function SignupPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1200);
  }

  const strength =
    form.password.length === 0
      ? 0
      : form.password.length < 6
      ? 1
      : form.password.length < 10
      ? 2
      : 3;

  const strengthLabel = ['', 'Weak', 'Okay', 'Strong'];
  const strengthColor = ['', 'bg-red-500', 'bg-[#FFA500]', 'bg-[#00FF40]'];

  if (done) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#00FF40]/10 border border-[#00FF40]/30 flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-[#00FF40]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome to FitFutures!</h2>
          <p className="text-[#555] mb-6 text-sm">Your account has been created. Start buying and selling.</p>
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
          <p className="text-[#555] text-sm">Create your free account</p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Username</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] text-sm">@</span>
                <input
                  type="text"
                  required
                  value={form.username}
                  onChange={(e) => update('username', e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  placeholder="your_handle"
                  className="w-full bg-[#111] border border-[#2a2a2a] rounded-xl pl-8 pr-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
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
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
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
              {form.password.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          i <= strength ? strengthColor[strength] : 'bg-[#2a2a2a]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-[11px] ${strength === 3 ? 'text-[#00FF40]' : strength === 2 ? 'text-[#FFA500]' : 'text-red-400'}`}>
                    {strengthLabel[strength]}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input type="checkbox" required id="terms" className="accent-[#00FF40] mt-0.5 flex-shrink-0" />
              <label htmlFor="terms" className="text-xs text-[#555] leading-relaxed">
                I agree to the{' '}
                <a href="#" className="text-[#00FF40] hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-[#00FF40] hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#00FF40] hover:bg-[#00e639] disabled:opacity-60 text-[#111] font-bold py-3 rounded-xl transition-colors"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-[#111]/40 border-t-[#111] rounded-full animate-spin" />
              ) : (
                <>Create Account <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2a2a2a]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#1a1a1a] px-3 text-xs text-[#444]">or sign up with</span>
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
          Already have an account?{' '}
          <Link href="/auth/login" className="text-[#00FF40] hover:underline font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
