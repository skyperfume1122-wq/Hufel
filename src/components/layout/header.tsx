'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { categories } from '@/data/categories';
import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { useLanguage } from '@/lib/language-context';
import { Menu, X, Search, ChevronDown, Heart, ShoppingBag, User } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { t } = useLanguage();

  const navItems = [
    { label: t('nav.products'), href: '/products', hasMega: true },
    { label: t('nav.collections'), href: '/collections' },
    { label: t('nav.projects'), href: '/projects' },
    { label: t('nav.inspiration'), href: '/inspiration' },
    { label: t('nav.brands'), href: '/brands' },
    { label: t('nav.downloads'), href: '/downloads' },
    { label: t('nav.about'), href: '/about' },
    { label: t('nav.contact'), href: '/contact' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out',
          isScrolled
            ? 'glass shadow-luxury'
            : 'bg-transparent'
        )}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo - استفاده از لوگوی اصلی کاربر */}
            <Link href="/" className="relative z-10">
              <div className="flex items-center gap-3">
                <img 
                  src="/images/brand/logo.png" 
                  alt="Hüfel - Luxury Hardware & Architecture"
                  className="h-14 md:h-20 w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => item.hasMega && setActiveMegaMenu(item.label)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium tracking-wider text-luxury-700 hover:text-luxury-900 transition-colors duration-300 uppercase flex items-center gap-1"
                  >
                    {item.label}
                    {item.hasMega && <ChevronDown className="w-3 h-3" />}
                  </Link>

                  {/* Mega Menu */}
                  {item.hasMega && (
                    <AnimatePresence>
                      {activeMegaMenu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1] }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-screen max-w-6xl"
                        >
                          <div className="bg-white/95 backdrop-blur-xl border border-luxury-100 p-8 shadow-luxury-xl">
                            <div className="grid grid-cols-4 gap-8">
                              {categories.slice(0, 8).map((cat) => (
                                <Link
                                  key={cat.id}
                                  href={`/categories/${cat.slug}`}
                                  className="group/card"
                                >
                                  <div className="aspect-[4/3] bg-luxury-50 mb-4 overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 group-hover/card:scale-105 transition-transform duration-700 flex items-center justify-center">
                                      <span className="text-luxury-400 text-sm font-medium tracking-wider uppercase">{cat.name}</span>
                                    </div>
                                  </div>
                                  <h4 className="text-sm font-medium text-luxury-900 group-hover/card:text-brand-600 transition-colors">
                                    {cat.name}
                                  </h4>
                                  <p className="text-xs text-luxury-400 mt-1">{cat.productCount} Products</p>
                                </Link>
                              ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-luxury-100 flex items-center justify-between">
                              <Link href="/products" className="text-xs tracking-wider uppercase text-luxury-500 hover:text-luxury-900 transition-colors">
                                View All Products →
                              </Link>
                              <Link href="/new-arrivals" className="text-xs tracking-wider uppercase text-brand-600 hover:text-brand-700 transition-colors">
                                New Arrivals →
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              {/* Language Switcher */}
              <LanguageSwitcher />

              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 text-luxury-600 hover:text-luxury-900 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link href="/wishlist" className="p-2.5 text-luxury-600 hover:text-luxury-900 transition-colors hidden sm:block">
                <Heart className="w-5 h-5" />
              </Link>
              <Link href="/compare" className="p-2.5 text-luxury-600 hover:text-luxury-900 transition-colors hidden md:block">
                <ShoppingBag className="w-5 h-5" />
              </Link>
              <Link href="/admin" className="p-2.5 text-luxury-600 hover:text-luxury-900 transition-colors hidden md:block">
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="xl:hidden p-2.5 text-luxury-600 hover:text-luxury-900 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-8"
            >
              <div className="section-container max-w-3xl">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, collections, articles..."
                    className="w-full pl-14 pr-4 py-4 text-lg border-b-2 border-luxury-200 focus:border-brand-500 outline-none bg-transparent text-luxury-900 placeholder:text-luxury-300"
                    autoFocus
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-luxury-400 hover:text-luxury-900"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {searchQuery.length > 0 && (
                  <div className="mt-8 space-y-4">
                    <p className="text-xs text-luxury-400 tracking-wider uppercase">Search Results</p>
                    <div className="text-luxury-500 text-sm">
                      Showing results for &ldquo;{searchQuery}&rdquo;
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-40 bg-white xl:hidden"
          >
            <div className="pt-24 pb-8 px-6 h-full overflow-y-auto">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-4 text-lg font-light text-luxury-900 border-b border-luxury-100 hover:text-brand-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8">
                <p className="text-xs text-luxury-400 tracking-wider uppercase mb-4">Quick Links</p>
                <div className="grid grid-cols-2 gap-4">
                  {categories.slice(0, 6).map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/categories/${cat.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm text-luxury-600 hover:text-luxury-900 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
