'use client';

import { motion } from 'framer-motion';
import { LuxuryContainer, SectionTitle } from '@/components/ui/luxury-container';
import { brands } from '@/data/brands';
import { Globe, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function BrandsPage() {
  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Partners</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">Our Partner<br /><span className="text-brand-400">Brands</span></h1>
            <p className="text-white/50 text-lg font-light max-w-xl">We partner with the world&apos;s finest hardware manufacturers to bring you the best selection.</p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {brands.map((brand, idx) => (
            <motion.div key={brand.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
              className="bg-white border border-luxury-100 p-8 hover:border-luxury-900 transition-all duration-300 group">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-luxury-50 flex items-center justify-center shrink-0">
                  <span className="text-xl font-bold text-luxury-400">{brand.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-medium text-luxury-900 group-hover:text-brand-600 transition-colors mb-2">{brand.name}</h3>
                  <p className="text-sm text-luxury-500 leading-relaxed mb-4">{brand.description}</p>
                  <div className="flex items-center gap-4 text-xs text-luxury-400">
                    <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {brand.country}</span>
                    {brand.website && (
                      <a href={brand.website} target="_blank" className="text-brand-600 hover:underline">Visit Website</a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
