import Link from 'next/link';
import { Globe, Share2, Play } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-[#1e1e1e] mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <p className="text-2xl font-bold mb-2">
              <span className="text-[#00FF40]">Fit</span>
              <span className="text-white">Futures</span>
            </p>
            <p className="text-sm text-[#555] leading-relaxed">
              The premier destination for streetwear & sneaker culture. Buy, sell, and discover.
            </p>
            <div className="flex gap-3 mt-4">
              {[Globe, Share2, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00FF40]/50 hover:text-[#00FF40] text-[#555] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Shop</h4>
            <ul className="space-y-2">
              {['Sneakers', 'Hoodies', 'Tees', 'Jackets', 'Accessories'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/marketplace?category=${item.toLowerCase()}`}
                    className="text-sm text-[#555] hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Sell</h4>
            <ul className="space-y-2">
              {[
                { label: 'List an Item', href: '/sell' },
                { label: 'Seller Guide', href: '#' },
                { label: 'Authentication', href: '#' },
                { label: 'Fees', href: '#' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-[#555] hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#00FF40] mb-3">Support</h4>
            <ul className="space-y-2">
              {['Help Centre', 'Buyer Protection', 'Returns', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-[#555] hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#1e1e1e] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#444]">© 2026 FitFutures. All rights reserved.</p>
          <div className="flex gap-4">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-xs text-[#444] hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
