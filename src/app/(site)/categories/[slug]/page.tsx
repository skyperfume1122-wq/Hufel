'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { categories } from '@/data/categories';
import { allProducts } from '@/data/products';
import { brands } from '@/data/brands';
import { Star, ChevronRight, SlidersHorizontal, Grid3X3, List, Heart, Search } from 'lucide-react';

export default function CategoryPage() {
  const params = useParams();
  const category = categories.find(c => c.slug === params.slug);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  if (!category) {
    return <div className="pt-32 text-center text-luxury-500">Category not found</div>;
  }

  const categoryProducts = allProducts.filter(p => p.categoryId === category.id);
  const subcategories = categories.filter(c => c.parentId === category.id);

  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">{category.name}</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">{category.name}</h1>
            <p className="text-white/50 text-lg font-light max-w-2xl">{category.description}</p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <div className="border-b border-luxury-100 bg-white sticky top-20 z-30">
        <LuxuryContainer className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-luxury-400">
              <Link href="/" className="hover:text-luxury-900">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href="/categories" className="hover:text-luxury-900">Categories</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-luxury-900">{category.name}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex border border-luxury-200">
                <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-luxury-900 text-white' : 'text-luxury-400'}`}><Grid3X3 className="w-4 h-4" /></button>
                <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-luxury-900 text-white' : 'text-luxury-400'}`}><List className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-12">
        <p className="text-sm text-luxury-500 mb-6">{categoryProducts.length} Products in {category.name}</p>
        <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5' : 'flex flex-col gap-4'}>
          {categoryProducts.map((product, idx) => (
            <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.02 }}>
              <Link href={`/products/${product.slug}`} className="group block">
                <div className="aspect-square bg-luxury-50 overflow-hidden relative">
                  <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                    <span className="text-luxury-400 text-xs px-4 text-center">{product.name}</span>
                  </div>
                  {product.isNew && <span className="absolute top-2 left-2 bg-brand-600 text-white text-[9px] tracking-widest uppercase px-2 py-0.5">New</span>}
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-medium text-luxury-900 group-hover:text-brand-600 transition-colors truncate">{product.name}</h3>
                  <p className="text-[11px] text-luxury-400 mt-1">{product.materials.join(', ')}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-2.5 h-2.5 ${i < Math.round(product.rating) ? 'text-brand-500 fill-brand-500' : 'text-luxury-200'}`} />
                    ))}
                    <span className="text-[10px] text-luxury-400">({product.reviewCount})</span>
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
