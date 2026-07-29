'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { Search, ChevronRight, Calendar, User, Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'blog-1',
    title: 'The Art of Hardware Selection: A Comprehensive Guide',
    excerpt: 'Choosing the right hardware can transform any space. Our expert guide covers everything from materials to finishes.',
    image: '/images/blog/hardware-guide.jpg',
    author: 'Alexander Weber',
    category: 'Design Tips',
    date: 'July 15, 2024',
    readingTime: '8 min read',
    featured: true,
  },
  {
    id: 'blog-2',
    title: 'Trends in Modern Kitchen Design for 2024',
    excerpt: 'Discover the latest trends shaping contemporary kitchen design, from smart storage to minimalist aesthetics.',
    image: '/images/blog/kitchen-trends-2024.jpg',
    author: 'Sofia Martinez',
    category: 'Kitchen Design',
    date: 'July 10, 2024',
    readingTime: '6 min read',
    featured: true,
  },
  {
    id: 'blog-3',
    title: 'Sustainability in Hardware Manufacturing',
    excerpt: 'How Hüfel is leading the way in sustainable production with innovative eco-friendly manufacturing processes.',
    image: '/images/blog/sustainability.jpg',
    author: 'Michael Chen',
    category: 'Sustainability',
    date: 'July 5, 2024',
    readingTime: '5 min read',
    featured: false,
  },
  {
    id: 'blog-4',
    title: 'Maximizing Small Spaces with Smart Storage',
    excerpt: 'Transform compact living areas with intelligent storage solutions that blend functionality with elegance.',
    image: '/images/blog/small-spaces.jpg',
    author: 'Emma Larsen',
    category: 'Interior Design',
    date: 'June 28, 2024',
    readingTime: '7 min read',
    featured: false,
  },
  {
    id: 'blog-5',
    title: 'The Rise of Smart Hardware in Modern Homes',
    excerpt: 'Explore how technology is revolutionizing hardware with automated systems and intelligent mechanisms.',
    image: '/images/blog/smart-hardware.jpg',
    author: 'David Kim',
    category: 'Technology',
    date: 'June 20, 2024',
    readingTime: '9 min read',
    featured: false,
  },
  {
    id: 'blog-6',
    title: 'Wardrobe Organization: A Complete Guide',
    excerpt: 'Create your dream wardrobe with our comprehensive guide to closet organization systems and accessories.',
    image: '/images/blog/wardrobe-guide.jpg',
    author: 'Anna Schmidt',
    category: 'Organization',
    date: 'June 15, 2024',
    readingTime: '6 min read',
    featured: false,
  },
];

const categories = ['All', 'Design Tips', 'Kitchen Design', 'Sustainability', 'Interior Design', 'Technology', 'Organization'];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  let filtered = blogPosts;
  if (activeCategory !== 'All') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q));
  }

  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Our Blog</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">
              Inspiration &<br />
              <span className="text-brand-400">Insights</span>
            </h1>
            <p className="text-white/50 text-lg font-light max-w-xl">
              Explore articles, guides, and stories from the world of luxury hardware and interior design.
            </p>
          </motion.div>
        </LuxuryContainer>
      </div>

      {/* Search & Categories */}
      <div className="border-b border-luxury-100 bg-white sticky top-20 z-30">
        <LuxuryContainer className="py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2 overflow-x-auto w-full sm:w-auto">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs tracking-wider whitespace-nowrap transition-all ${
                    activeCategory === cat ? 'bg-luxury-900 text-white' : 'bg-luxury-50 text-luxury-600 hover:bg-luxury-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-luxury-200 outline-none focus:border-luxury-900 bg-luxury-50"
              />
            </div>
          </div>
        </LuxuryContainer>
      </div>

      {/* Blog Grid */}
      <LuxuryContainer className="py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-luxury-400">No articles found. Try a different search term.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link href={`/blog/${post.id}`} className="group block">
                  <div className="aspect-[16/10] bg-luxury-100 overflow-hidden mb-5">
                    <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                      <span className="text-luxury-400 text-xs">Article Image</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-luxury-400 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readingTime}</span>
                  </div>
                  <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 tracking-wider uppercase">
                    {post.category}
                  </span>
                  <h2 className="text-lg font-medium text-luxury-900 group-hover:text-brand-600 transition-colors mt-3 mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-luxury-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-2 mt-4 text-xs text-luxury-400">
                    <User className="w-3 h-3" /> {post.author}
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </LuxuryContainer>
    </div>
  );
}
