'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer, SectionTitle } from '@/components/ui/luxury-container';
import { allProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { 
  Star, ChevronDown, Grid3X3, List, SlidersHorizontal, 
  X, Search, ArrowUpDown, Heart
} from 'lucide-react';

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  let filtered = [...allProducts];
  
  if (selectedCategory) {
    filtered = filtered.filter(p => p.categoryId === selectedCategory);
  }
  if (selectedBrand) {
    filtered = filtered.filter(p => p.brandId === selectedBrand);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.sku.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  switch (sortBy) {
    case 'newest': filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    case 'oldest': filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()); break;
    case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
    case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  const filters = [
    { label: 'Category', options: categories.map(c => ({ value: c.id, label: c.name })), selected: selectedCategory, set: setSelectedCategory },
    { label: 'Brand', options: brands.map(b => ({ value: b.id, label: b.name })), selected: selectedBrand, set: setSelectedBrand },
    { label: 'New', options: [{ value: 'yes', label: 'New Arrivals' }], selected: null, set: () => {} },
  ];

  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-luxury-950 text-white py-16">
        <LuxuryContainer>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">All Products</p>
            <h1 className="text-4xl md:text-5xl font-display font-light text-white mb-4">
              Complete Collection
            </h1>
            <p className="text-white/50 text-lg font-light max-w-xl">
              Browse our comprehensive range of premium hardware solutions, engineered for the world&apos;s finest interiors.
            </p>
          </motion.div>
        </LuxuryContainer>
      </div>

      {/* Toolbar */}
      <div className="border-b border-luxury-100 bg-white sticky top-20 z-30">
        <LuxuryContainer className="py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-luxury-50"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-4">
              <div className="flex border border-luxury-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-luxury-900 text-white' : 'text-luxury-400 hover:text-luxury-900'}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-luxury-900 text-white' : 'text-luxury-400 hover:text-luxury-900'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-luxury-200 px-3 py-2.5 outline-none bg-luxury-50 text-luxury-700"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
              </select>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2.5 border border-luxury-200 text-sm text-luxury-700 hover:bg-luxury-50 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>
        </LuxuryContainer>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b border-luxury-100 bg-luxury-50 overflow-hidden"
          >
            <LuxuryContainer className="py-6">
              <div className="flex flex-wrap gap-8">
                {filters.map(filter => (
                  <div key={filter.label}>
                    <p className="text-xs tracking-wider uppercase text-luxury-500 mb-3">{filter.label}</p>
                    <div className="flex flex-wrap gap-2">
                      {filter.options.map(opt => (
                        <button
                          key={opt.value}
                          onClick={() => filter.set(filter.selected === opt.value ? null : opt.value)}
                          className={`px-4 py-2 text-xs tracking-wider transition-all ${
                            filter.selected === opt.value
                              ? 'bg-luxury-900 text-white'
                              : 'bg-white text-luxury-600 border border-luxury-200 hover:border-luxury-900'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </LuxuryContainer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      <LuxuryContainer className="py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-luxury-500">{filtered.length} Products</p>
          {(selectedCategory || selectedBrand) && (
            <button
              onClick={() => { setSelectedCategory(null); setSelectedBrand(null); }}
              className="text-xs text-brand-600 hover:underline flex items-center gap-1"
            >
              <X className="w-3 h-3" /> Clear Filters
            </button>
          )}
        </div>

        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5' 
          : 'flex flex-col gap-4'
        }>
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
            >
              <Link href={`/products/${product.slug}`} className={`group block ${viewMode === 'list' ? 'flex gap-6' : ''}`}>
                <div className={`${viewMode === 'list' ? 'w-48 shrink-0' : ''} aspect-square bg-luxury-50 overflow-hidden relative`}>
                  <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                    <span className="text-luxury-400 text-xs font-medium tracking-wider uppercase px-4 text-center">
                      {product.name}
                    </span>
                  </div>
                  {product.isNew && <span className="absolute top-2 left-2 bg-brand-600 text-white text-[9px] tracking-widest uppercase px-2 py-0.5">New</span>}
                  <button className="absolute top-2 right-2 w-8 h-8 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-3.5 h-3.5 text-luxury-600" />
                  </button>
                </div>
                <div className={viewMode === 'list' ? 'flex-1 py-2' : 'p-3'}>
                  <h3 className="text-sm font-medium text-luxury-900 group-hover:text-brand-600 transition-colors truncate">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-luxury-400 mt-1">SKU: {product.sku}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-2.5 h-2.5 ${i < Math.round(product.rating) ? 'text-brand-500 fill-brand-500' : 'text-luxury-200'}`} />
                      ))}
                    </div>
                    <span className="text-[10px] text-luxury-400">({product.reviewCount})</span>
                  </div>
                  <p className="text-[11px] text-luxury-400 mt-1 truncate">{product.materials.join(', ')}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
