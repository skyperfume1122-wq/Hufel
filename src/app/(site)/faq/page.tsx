'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { ChevronDown, Search } from 'lucide-react';

const faqData = [
  {
    category: 'Products',
    items: [
      { q: 'What materials are Hüfel products made from?', a: 'Hüfel products are crafted from the finest materials including solid brass, stainless steel, aluminum, titanium, and zinc alloys. Each material is selected for its durability, aesthetic appeal, and performance characteristics.' },
      { q: 'What finishes are available?', a: 'We offer a wide range of finishes including Brushed Brass, Polished Chrome, Matte Black, Satin Nickel, Bronze, Gold PVD, Champagne, Titanium, Copper, and Gunmetal. Custom finishes are available for bulk orders.' },
      { q: 'Are Hüfel products covered by warranty?', a: 'Yes, all Hüfel products come with a 25-year warranty against manufacturing defects. This reflects our commitment to quality and durability.' },
      { q: 'Where are Hüfel products manufactured?', a: 'Our products are designed and manufactured in Germany, adhering to the highest standards of precision engineering and quality control.' },
    ],
  },
  {
    category: 'Orders & Shipping',
    items: [
      { q: 'How can I place an order?', a: 'Orders can be placed through our website, by contacting our sales team, or by visiting one of our authorized representatives. For bulk orders, please contact our B2B department.' },
      { q: 'What are the shipping options?', a: 'We offer worldwide shipping through our logistics partners. Standard shipping takes 5-7 business days, while express shipping is available for 2-3 business days.' },
      { q: 'Do you ship internationally?', a: 'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination.' },
    ],
  },
  {
    category: 'Technical Support',
    items: [
      { q: 'Do you provide installation guides?', a: 'Yes, every product comes with a detailed installation guide. We also provide video tutorials and CAD files for professional installers.' },
      { q: 'Can I get CAD or BIM files?', a: 'Absolutely. All our products have corresponding CAD and BIM files available for download on each product page and in our Downloads section.' },
      { q: 'What is the load capacity of your drawer systems?', a: 'Our drawer systems have load capacities ranging from 30kg to 80kg depending on the model. Please check individual product specifications for exact ratings.' },
    ],
  },
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleItem = (id: string) => {
    setOpenItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Support</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">
              Frequently Asked<br />
              <span className="text-brand-400">Questions</span>
            </h1>
            <p className="text-white/50 text-lg font-light max-w-xl">Find answers to common questions about our products and services.</p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-16">
        <div className="max-w-3xl mx-auto">
          <div className="relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-300" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search FAQs..." 
              className="w-full pl-12 pr-4 py-4 text-lg border border-luxury-200 outline-none focus:border-luxury-900 transition-colors" />
          </div>

          {faqData.map((cat, catIdx) => (
            <div key={cat.category} className="mb-12">
              <h2 className="text-2xl font-display font-light text-luxury-900 mb-6">{cat.category}</h2>
              <div className="space-y-2">
                {cat.items.map((item, idx) => {
                  const id = `${catIdx}-${idx}`;
                  const isOpen = openItems.includes(id);
                  const matches = searchQuery === '' || 
                    item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.a.toLowerCase().includes(searchQuery.toLowerCase());
                  
                  if (!matches) return null;

                  return (
                    <motion.div key={id} className="border border-luxury-100">
                      <button onClick={() => toggleItem(id)}
                        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-luxury-50 transition-colors">
                        <span className="text-sm font-medium text-luxury-900 pr-4">{item.q}</span>
                        <ChevronDown className={`w-4 h-4 text-luxury-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden">
                            <div className="px-6 pb-5 text-sm text-luxury-500 leading-relaxed">{item.a}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
