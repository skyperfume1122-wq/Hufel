'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { newProducts } from '@/data/products';
import { Star } from 'lucide-react';

export default function NewArrivalsPage() {
  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Latest</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">New<br /><span className="text-brand-400">Arrivals</span></h1>
            <p className="text-white/50 text-lg font-light max-w-xl">Discover our newest products — fresh designs, innovative mechanisms, and exquisite finishes.</p>
          </motion.div>
        </LuxuryContainer>
      </div>
      <LuxuryContainer className="py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {newProducts.map((product, idx) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.02 }}>
              <Link href={`/products/${product.slug}`} className="group block card-luxury">
                <div className="aspect-square bg-luxury-50 overflow-hidden relative">
                  <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                    <span className="text-luxury-400 text-xs px-4 text-center">{product.name}</span>
                  </div>
                  <span className="absolute top-2 left-2 bg-brand-600 text-white text-[9px] tracking-widest uppercase px-2 py-0.5">New</span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-luxury-900 truncate">{product.name}</h3>
                  <p className="text-xs text-luxury-400 mt-1">{product.materials.join(', ')}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
