'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { bestSellerProducts } from '@/data/products';
import { Star, TrendingUp } from 'lucide-react';

export default function BestSellersPage() {
  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Popular</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">Best<br /><span className="text-brand-400">Sellers</span></h1>
            <p className="text-white/50 text-lg font-light max-w-xl">Our most popular products, chosen by architects and designers worldwide.</p>
          </motion.div>
        </LuxuryContainer>
      </div>
      <LuxuryContainer className="py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {bestSellerProducts.map((product, idx) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.02 }}>
              <Link href={`/products/${product.slug}`} className="group block card-luxury">
                <div className="aspect-square bg-luxury-50 overflow-hidden relative">
                  <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                    <span className="text-luxury-400 text-xs px-4 text-center">{product.name}</span>
                  </div>
                  <span className="absolute top-2 right-2 bg-luxury-900 text-white text-[9px] tracking-widest uppercase px-2 py-0.5 flex items-center gap-1">
                    <TrendingUp className="w-2.5 h-2.5" /> Best
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-luxury-900 truncate">{product.name}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-2.5 h-2.5 ${i < Math.round(product.rating) ? 'text-brand-500 fill-brand-500' : 'text-luxury-200'}`} />
                    ))}
                    <span className="text-[10px] text-luxury-400 ml-1">({product.reviewCount})</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
