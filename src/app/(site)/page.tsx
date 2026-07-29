'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer, SectionTitle, SectionPadding } from '@/components/ui/luxury-container';
import { featuredProducts, newProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { banners } from '@/data/banners';
import { ArrowDown, ChevronRight, Play, Pause, Volume2, VolumeX, ExternalLink, Star, RotateCcw } from 'lucide-react';

export default function HomePage() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  return (
    <>
      {/* ============================================================
          CINEMATIC HERO VIDEO SECTION
          ============================================================ */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60 z-10" />
          {/* Fallback gradient if no video */}
          <div className="absolute inset-0 bg-gradient-to-br from-luxury-950 via-luxury-900 to-brand-950 z-0">
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(171,132,96,0.3) 0%, transparent 50%), 
                               radial-gradient(circle at 80% 20%, rgba(200,179,150,0.2) 0%, transparent 50%)`
            }} />
          </div>
          <video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="/images/brand/logo-original.jpg"
          >
            <source src="/videos/hero-main.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ y: heroTextY }}
          className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="text-brand-400 tracking-[0.3em] text-sm md:text-base uppercase mb-6"
          >
            Luxury Hardware &amp; Architecture
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-light text-white tracking-tight leading-none mb-8"
          >
            Crafted for
            <br />
            <span className="text-brand-400">Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.65, 0, 0.35, 1] }}
            className="max-w-xl text-white/60 text-lg font-light leading-relaxed mb-12"
          >
            Where precision engineering meets timeless design. Discover the world&apos;s finest 
            hardware solutions for architecture and interior spaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6, ease: [0.65, 0, 0.35, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/products"
              className="btn-luxury bg-white text-luxury-900 hover:bg-luxury-100 px-10 py-4 text-sm"
            >
              Explore Collection
            </Link>
            <Link
              href="/downloads"
              className="btn-luxury-outline border-white/30 text-white hover:bg-white hover:text-luxury-900 px-10 py-4 text-sm"
            >
              Download Catalog
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-white/40" />
          </motion.div>
        </motion.div>

        {/* Video Controls */}
        <div className="absolute bottom-12 right-12 z-20 flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </section>

      {/* ============================================================
          BRAND INTRODUCTION
          ============================================================ */}
      <SectionPadding className="bg-white">
        <LuxuryContainer>
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
            >
              <p className="section-subtitle">About Hüfel</p>
              <h2 className="section-title text-left mb-6">
                Where Craftsmanship<br />
                <span className="text-brand-600">Meets Innovation</span>
              </h2>
              <div className="divider-luxury" />
              <p className="text-luxury text-lg leading-relaxed mb-8">
                Since our founding, Hüfel has been dedicated to creating the world&apos;s finest 
                hardware solutions. Every product is a testament to our unwavering commitment 
                to quality, precision, and design excellence.
              </p>
              <p className="text-luxury-500 leading-relaxed mb-8">
                From our state-of-the-art facility in Germany to our global network of partners, 
                we bring decades of engineering expertise to every piece we create. Our 
                collaborations with leading architects and designers ensure that Hüfel remains 
                at the forefront of architectural hardware innovation.
              </p>
              <Link href="/about" className="btn-luxury">
                Discover Our Story <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-luxury-100 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-luxury-200 via-brand-100 to-luxury-100 flex items-center justify-center p-12">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-luxury-900 mx-auto mb-6 flex items-center justify-center">
                      <span className="text-white font-display text-4xl font-light">H</span>
                    </div>
                    <p className="text-luxury-500 text-sm tracking-widest uppercase">Est. 2024</p>
                    <div className="w-12 h-0.5 bg-brand-500 mx-auto mt-4" />
                  </div>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-luxury-200 -z-10" />
            </motion.div>
          </div>
        </LuxuryContainer>
      </SectionPadding>

      {/* ============================================================
          CATEGORIES SECTION
          ============================================================ */}
      <SectionPadding className="bg-luxury-50">
        <LuxuryContainer>
          <SectionTitle
            title="Product Categories"
            subtitle="Comprehensive Solutions"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.slice(0, 8).map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.65, 0, 0.35, 1] }}
              >
                <Link href={`/categories/${cat.slug}`} className="group block">
                  <div className="aspect-[4/3] bg-luxury-100 overflow-hidden mb-4 relative">
                    <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-300 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                      <span className="text-luxury-500 text-lg font-light tracking-wider uppercase group-hover:text-brand-600 transition-colors">
                        {cat.name}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-luxury-900/0 group-hover:bg-luxury-900/10 transition-colors duration-500" />
                  </div>
                  <h3 className="text-sm font-medium text-luxury-900 group-hover:text-brand-600 transition-colors tracking-wide">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-luxury-400 mt-1">{cat.productCount} Products</p>
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/categories" className="btn-luxury-outline inline-flex items-center gap-2">
              View All Categories <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </LuxuryContainer>
      </SectionPadding>

      {/* ============================================================
          FEATURED PRODUCTS
          ============================================================ */}
      <SectionPadding className="bg-white">
        <LuxuryContainer>
          <SectionTitle
            title="Featured Products"
            subtitle="Editor's Choice"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.65, 0, 0.35, 1] }}
              >
                <Link href={`/products/${product.slug}`} className="group block card-luxury">
                  <div className="aspect-square bg-luxury-50 overflow-hidden relative">
                    <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                      <span className="text-luxury-400 text-xs font-medium tracking-wider uppercase px-4 text-center">
                        {product.name}
                      </span>
                    </div>
                    {product.isNew && (
                      <span className="absolute top-3 left-3 bg-brand-600 text-white text-[10px] tracking-widest uppercase px-3 py-1">
                        New
                      </span>
                    )}
                    {product.isBestSeller && (
                      <span className="absolute top-3 right-3 bg-luxury-900 text-white text-[10px] tracking-widest uppercase px-3 py-1">
                        Best Seller
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-luxury-900 group-hover:text-brand-600 transition-colors truncate">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.round(product.rating) ? 'text-brand-500 fill-brand-500' : 'text-luxury-200'}`} />
                        ))}
                      </div>
                      <span className="text-[10px] text-luxury-400">({product.reviewCount})</span>
                    </div>
                    <p className="text-xs text-luxury-400 mt-2 truncate">
                      {product.materials.join(', ')} · {product.finish[0]}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </LuxuryContainer>
      </SectionPadding>

      {/* ============================================================
          STATS / COMPANY NUMBERS
          ============================================================ */}
      <SectionPadding className="bg-luxury-900 text-white">
        <LuxuryContainer>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { number: '150+', label: 'Products' },
              { number: '25+', label: 'Years Warranty' },
              { number: '50+', label: 'Countries' },
              { number: '10K+', label: 'Projects' },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="stat-number text-white">{stat.number}</div>
                <div className="stat-label text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </LuxuryContainer>
      </SectionPadding>

      {/* ============================================================
          BRAND PARTNERS MARQUEE
          ============================================================ */}
      <SectionPadding className="bg-white overflow-hidden">
        <LuxuryContainer className="mb-12">
          <SectionTitle
            title="Our Brand Partners"
            subtitle="Global Excellence"
          />
        </LuxuryContainer>
        <div className="marquee border-y border-luxury-100 py-8">
          <div className="marquee-content">
            {[...brands, ...brands].map((brand, idx) => (
              <div key={`${brand.id}-${idx}`} className="mx-12 flex items-center gap-3">
                <div className="w-10 h-10 bg-luxury-100 flex items-center justify-center rounded-full">
                  <span className="text-xs font-bold text-luxury-400">{brand.name.charAt(0)}</span>
                </div>
                <span className="text-sm font-medium text-luxury-500 tracking-widest uppercase whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </SectionPadding>

      {/* ============================================================
          CTA SECTION
          ============================================================ */}
      <SectionPadding className="bg-luxury-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(171,132,96,0.5) 0%, transparent 60%)`
        }} />
        <LuxuryContainer className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-6">
              Let&apos;s Create Together
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-light tracking-tight mb-8">
              Ready to Transform Your<br />
              <span className="text-brand-400">Space?</span>
            </h2>
            <p className="max-w-xl mx-auto text-white/50 text-lg font-light leading-relaxed mb-12">
              Whether you&apos;re an architect, designer, or homeowner, our team is ready 
              to help you find the perfect hardware solutions for your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-luxury bg-brand-600 hover:bg-brand-700 text-white px-10 py-4">
                Get in Touch
              </Link>
              <Link href="/representatives" className="btn-luxury-outline border-white/20 text-white hover:bg-white hover:text-luxury-900 px-10 py-4">
                Find a Representative
              </Link>
            </div>
          </motion.div>
        </LuxuryContainer>
      </SectionPadding>

      {/* ============================================================
          BLOG PREVIEW
          ============================================================ */}
      <SectionPadding className="bg-white">
        <LuxuryContainer>
          <SectionTitle
            title="Latest Articles"
            subtitle="Inspiration & Insights"
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'The Art of Hardware Selection',
                excerpt: 'A comprehensive guide to choosing the perfect hardware for your interior project.',
                image: '/images/blog/hardware-selection.jpg',
                date: 'July 15, 2024',
              },
              {
                title: 'Trends in Modern Kitchen Design',
                excerpt: 'Discover the latest trends shaping contemporary kitchen design and hardware.',
                image: '/images/blog/kitchen-trends.jpg',
                date: 'July 10, 2024',
              },
              {
                title: 'Sustainability in Manufacturing',
                excerpt: 'How Hüfel is leading the way in sustainable hardware production.',
                image: '/images/blog/sustainability.jpg',
                date: 'July 5, 2024',
              },
            ].map((post, idx) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Link href="/blog" className="group block">
                  <div className="aspect-[16/10] bg-luxury-100 overflow-hidden mb-5">
                    <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <p className="text-xs text-luxury-400 tracking-wider mb-2">{post.date}</p>
                  <h3 className="text-lg font-medium text-luxury-900 group-hover:text-brand-600 transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-luxury-500 leading-relaxed">{post.excerpt}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </LuxuryContainer>
      </SectionPadding>
    </>
  );
}
