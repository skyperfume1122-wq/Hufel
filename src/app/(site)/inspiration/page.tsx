'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { BookOpen, Sparkles, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const styles = ['Modern', 'Classic', 'Minimal', 'Industrial', 'Scandinavian', 'Japanese', 'Luxury'];

const lookbookItems = [
  { title: 'Modern Kitchen with Walnut Accents', style: 'Modern', description: 'Clean lines and natural wood create a warm, contemporary kitchen space.', image: '/images/inspiration/modern-kitchen.jpg' },
  { title: 'Classic Wardrobe with Gold Details', style: 'Classic', description: 'Timeless elegance with gold-plated hardware and rich wood finishes.', image: '/images/inspiration/classic-wardrobe.jpg' },
  { title: 'Minimalist Living Room', style: 'Minimal', description: 'Less is more with sleek, concealed hardware and clean aesthetics.', image: '/images/inspiration/minimal-living.jpg' },
  { title: 'Industrial Loft Kitchen', style: 'Industrial', description: 'Raw materials meet precision hardware in this urban kitchen design.', image: '/images/inspiration/industrial-kitchen.jpg' },
  { title: 'Scandi-Inspired Closet', style: 'Scandinavian', description: 'Light wood and soft-close systems define this Nordic wardrobe.', image: '/images/inspiration/scandi-closet.jpg' },
  { title: 'Japanese Minimalist Bathroom', style: 'Japanese', description: 'Zen simplicity with matte black hardware and natural stone.', image: '/images/inspiration/japanese-bath.jpg' },
];

export default function InspirationPage() {
  const [activeStyle, setActiveStyle] = useState('All');
  let filtered = lookbookItems;
  if (activeStyle !== 'All') filtered = filtered.filter(i => i.style === activeStyle);

  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Inspiration</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">Design<br /><span className="text-brand-400">Inspiration</span></h1>
            <p className="text-white/50 text-lg font-light max-w-xl">Explore our lookbook for ideas on how to style Hüfel hardware in your space.</p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <div className="border-b border-luxury-100 bg-white sticky top-20 z-30">
        <LuxuryContainer className="py-4">
          <div className="flex gap-2 overflow-x-auto">
            <button onClick={() => setActiveStyle('All')} className={`px-4 py-2 text-xs tracking-wider whitespace-nowrap transition-all ${activeStyle === 'All' ? 'bg-luxury-900 text-white' : 'bg-luxury-50 text-luxury-600 hover:bg-luxury-100'}`}>All</button>
            {styles.map(style => (
              <button key={style} onClick={() => setActiveStyle(style)} className={`px-4 py-2 text-xs tracking-wider whitespace-nowrap transition-all ${activeStyle === style ? 'bg-luxury-900 text-white' : 'bg-luxury-50 text-luxury-600 hover:bg-luxury-100'}`}>{style}</button>
            ))}
          </div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, idx) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
              className="group cursor-pointer">
              <div className="aspect-[4/3] bg-luxury-100 overflow-hidden mb-4">
                <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-luxury-300" />
                </div>
              </div>
              <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 tracking-wider uppercase">{item.style}</span>
              <h3 className="text-lg font-medium text-luxury-900 group-hover:text-brand-600 transition-colors mt-2 mb-1">{item.title}</h3>
              <p className="text-sm text-luxury-500">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
