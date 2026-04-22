'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Upload, X, Check, Info, ArrowRight } from 'lucide-react';
import { BRANDS, CONDITIONS, SIZES_CLOTHING, SIZES_SNEAKERS } from '@/data/listings';

const CATEGORIES = [
  { value: 'sneakers', label: 'Sneakers', emoji: '👟' },
  { value: 'hoodies', label: 'Hoodies', emoji: '🧥' },
  { value: 'tees', label: 'Tees', emoji: '👕' },
  { value: 'jackets', label: 'Jackets', emoji: '🧤' },
  { value: 'pants', label: 'Pants', emoji: '👖' },
  { value: 'accessories', label: 'Accessories', emoji: '🧢' },
];

interface FormState {
  title: string;
  brand: string;
  customBrand: string;
  category: string;
  condition: string;
  size: string;
  price: string;
  description: string;
  colorway: string;
  sku: string;
  tags: string;
  shipsFrom: string;
}

export default function SellPage() {
  const [form, setForm] = useState<FormState>({
    title: '',
    brand: '',
    customBrand: '',
    category: '',
    condition: '',
    size: '',
    price: '',
    description: '',
    colorway: '',
    sku: '',
    tags: '',
    shipsFrom: '',
  });
  const [images, setImages] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  function update(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  }

  function addImage() {
    if (images.length < 8) {
      const placeholders = [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
        'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80',
        'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&q=80',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80',
      ];
      setImages((p) => [...p, placeholders[p.length % placeholders.length]]);
    }
  }

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.category) e.category = 'Select a category';
    if (!form.condition) e.condition = 'Select a condition';
    if (!form.price || Number(form.price) <= 0) e.price = 'Enter a valid price';
    if (!form.description.trim()) e.description = 'Add a description';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  const sizes = form.category === 'sneakers' ? SIZES_SNEAKERS : SIZES_CLOTHING;

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#00FF40]/10 border border-[#00FF40]/30 flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-[#00FF40]" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">Listing Published!</h1>
        <p className="text-[#555] mb-8">
          Your item is now live on FitFutures. Buyers can find it in the marketplace.
        </p>
        <div className="flex flex-col gap-3">
          <a
            href="/marketplace"
            className="block bg-[#00FF40] hover:bg-[#00e639] text-[#111] font-bold py-3 rounded-xl transition-colors"
          >
            View Marketplace
          </a>
          <button
            onClick={() => { setSubmitted(false); setForm({ title: '', brand: '', customBrand: '', category: '', condition: '', size: '', price: '', description: '', colorway: '', sku: '', tags: '', shipsFrom: '' }); setImages([]); }}
            className="bg-[#1a1a1a] border border-[#2a2a2a] text-white py-3 rounded-xl hover:border-[#00FF40]/50 transition-colors"
          >
            List Another Item
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-1">List an Item</h1>
      <p className="text-sm text-[#555] mb-8">Selling is free. We only take 5% when your item sells.</p>

      <form onSubmit={submit} className="space-y-6">
        {/* Photos */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">
            Photos <span className="text-[#555] normal-case tracking-normal font-normal">(up to 8)</span>
          </label>
          <div className="grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-[#1a1a1a] border border-[#2a2a2a]">
                <Image src={img} alt="" fill className="object-cover" sizes="100px" />
                <button
                  type="button"
                  onClick={() => setImages((p) => p.filter((_, j) => j !== i))}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 flex items-center justify-center"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ))}
            {images.length < 8 && (
              <button
                type="button"
                onClick={addImage}
                className="aspect-square rounded-xl border-2 border-dashed border-[#2a2a2a] hover:border-[#00FF40]/50 flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <Upload className="w-5 h-5 text-[#555]" />
                <span className="text-[10px] text-[#555]">Add photo</span>
              </button>
            )}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Category *</label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => { update('category', cat.value); update('size', ''); }}
                className={`flex flex-col items-center gap-1 py-3 rounded-xl border text-xs font-semibold transition-colors ${
                  form.category === cat.value
                    ? 'bg-[#00FF40]/10 border-[#00FF40] text-[#00FF40]'
                    : 'bg-[#1a1a1a] border-[#2a2a2a] text-[#aaa] hover:border-[#00FF40]/40'
                }`}
              >
                <span className="text-xl">{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
          {errors.category && <p className="text-xs text-red-400 mt-1">{errors.category}</p>}
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-2">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="e.g. Nike Air Jordan 1 Retro High OG 'Chicago'"
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] transition-colors"
          />
          {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
        </div>

        {/* Brand */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-2">Brand</label>
          <select
            value={form.brand}
            onChange={(e) => update('brand', e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00FF40] appearance-none"
          >
            <option value="">Select brand…</option>
            {BRANDS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
            <option value="other">Other</option>
          </select>
          {form.brand === 'other' && (
            <input
              type="text"
              value={form.customBrand}
              onChange={(e) => update('customBrand', e.target.value)}
              placeholder="Enter brand name"
              className="mt-2 w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40]"
            />
          )}
        </div>

        {/* Condition + Size */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-2">Condition *</label>
            <select
              value={form.condition}
              onChange={(e) => update('condition', e.target.value)}
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00FF40] appearance-none"
            >
              <option value="">Select…</option>
              {CONDITIONS.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            {errors.condition && <p className="text-xs text-red-400 mt-1">{errors.condition}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-2">Size</label>
            <select
              value={form.size}
              onChange={(e) => update('size', e.target.value)}
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00FF40] appearance-none"
              disabled={!form.category}
            >
              <option value="">Select…</option>
              {sizes.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-2">Price *</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#555] font-bold">£</span>
            <input
              type="number"
              value={form.price}
              onChange={(e) => update('price', e.target.value)}
              placeholder="0"
              min="0"
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-8 pr-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40]"
            />
          </div>
          {form.price && Number(form.price) > 0 && (
            <p className="text-xs text-[#555] mt-1">
              You receive: <span className="text-white font-semibold">£{(Number(form.price) * 0.95).toFixed(2)}</span>
              {' '}(after 5% fee)
            </p>
          )}
          {errors.price && <p className="text-xs text-red-400 mt-1">{errors.price}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-2">Description *</label>
          <textarea
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Describe the item — condition details, how it was worn, what's included (box, tags, lace bags, etc.)…"
            rows={4}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] resize-none"
          />
          {errors.description && <p className="text-xs text-red-400 mt-1">{errors.description}</p>}
        </div>

        {/* Optional fields */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Colorway</label>
            <input
              type="text"
              value={form.colorway}
              onChange={(e) => update('colorway', e.target.value)}
              placeholder="e.g. White/Black"
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Style Code / SKU</label>
            <input
              type="text"
              value={form.sku}
              onChange={(e) => update('sku', e.target.value)}
              placeholder="e.g. 555088-101"
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40] font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Tags</label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => update('tags', e.target.value)}
            placeholder="jordan, chicago, retro, og (comma separated)"
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-[#555] mb-2">Ships From</label>
          <input
            type="text"
            value={form.shipsFrom}
            onChange={(e) => update('shipsFrom', e.target.value)}
            placeholder="e.g. London, UK"
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#00FF40]"
          />
        </div>

        {/* Info notice */}
        <div className="flex gap-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4">
          <Info className="w-4 h-4 text-[#00FF40] flex-shrink-0 mt-0.5" />
          <p className="text-xs text-[#555] leading-relaxed">
            All listings are subject to our authenticity policy. Fake or misrepresented items will be removed
            and your account may be suspended.
          </p>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-[#00FF40] hover:bg-[#00e639] text-[#111] font-bold py-4 rounded-xl transition-colors text-base"
        >
          Publish Listing <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
