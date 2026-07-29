'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { Mail, Phone, MapPin, Globe, Camera, Video, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="section-container py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-brand-400 mb-4">Stay Inspired</p>
              <h3 className="text-3xl md:text-4xl font-light tracking-tight">
                Subscribe to our<br />
                <span className="text-brand-400">Newsletter</span>
              </h3>
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-white/5 border border-white/20 px-6 py-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-brand-500 transition-colors"
              />
              <button className="btn-luxury bg-brand-600 hover:bg-brand-700 text-white px-8 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img 
                src="/images/brand/logo.png" 
                alt="Hüfel - Luxury Hardware & Architecture"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm mb-6">
              Hüfel is a global leader in luxury hardware, offering premium handles, hinges, drawer systems, and architectural solutions for the world&apos;s finest interiors.
            </p>
            <div className="flex gap-3">
              {[Globe, Camera, Video, Globe].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-brand-500 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-white/60 mb-6">Products</h4>
            <ul className="space-y-3">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.slug}`} className="text-sm text-white/40 hover:text-white transition-colors duration-300">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-white/60 mb-6">Brands</h4>
            <ul className="space-y-3">
              {brands.slice(0, 6).map((brand) => (
                <li key={brand.id}>
                  <Link href={`/brands/${brand.slug}`} className="text-sm text-white/40 hover:text-white transition-colors duration-300">
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-white/60 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Projects', href: '/projects' },
                { label: 'Inspiration', href: '/inspiration' },
                { label: 'Blog', href: '/blog' },
                { label: 'Downloads', href: '/downloads' },
                { label: 'Careers', href: '/careers' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/40 hover:text-white transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.15em] uppercase text-white/60 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                <span className="text-sm text-white/40">Friedrichstrabe 142<br />10117 Berlin, Germany</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="tel:+493012345678" className="text-sm text-white/40 hover:text-white transition-colors">+49 30 1234 5678</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                <a href="mailto:info@hufel.com" className="text-sm text-white/40 hover:text-white transition-colors">info@hufel.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Hüfel. All rights reserved. Luxury Hardware &amp; Architecture.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms of Service</Link>
            <Link href="/faq" className="text-xs text-white/30 hover:text-white/60 transition-colors">FAQ</Link>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-brand-500 transition-all duration-300"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
