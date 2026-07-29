'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { MapPin, Calendar, Building2, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const projects = [
  { id: 'proj-1', title: 'Burj Al Arab Suite Renovation', location: 'Dubai, UAE', architect: 'Zaha Hadid Architects', year: 2024, category: 'Hospitality', image: '/images/projects/burj-al-arab.jpg', featured: true },
  { id: 'proj-2', title: 'Private Villa Amalfi Coast', location: 'Amalfi, Italy', architect: 'Studio Marco Piva', year: 2024, category: 'Residential', image: '/images/projects/amalfi.jpg', featured: true },
  { id: 'proj-3', title: 'Berlin Modern Art Museum', location: 'Berlin, Germany', architect: 'David Chipperfield', year: 2023, category: 'Cultural', image: '/images/projects/berlin-museum.jpg', featured: true },
  { id: 'proj-4', title: 'Tokyo Skyline Penthouse', location: 'Tokyo, Japan', architect: 'Kengo Kuma', year: 2024, category: 'Residential', image: '/images/projects/tokyo.jpg', featured: false },
  { id: 'proj-5', title: 'Luxury Retail Store Milan', location: 'Milan, Italy', architect: 'Patricia Urquiola', year: 2023, category: 'Retail', image: '/images/projects/milan.jpg', featured: false },
  { id: 'proj-6', title: 'Corporate HQ Frankfurt', location: 'Frankfurt, Germany', architect: 'Foster + Partners', year: 2024, category: 'Commercial', image: '/images/projects/frankfurt.jpg', featured: false },
];

const categories = ['All', 'Residential', 'Hospitality', 'Commercial', 'Cultural', 'Retail'];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  let filtered = projects;
  if (activeCategory !== 'All') filtered = filtered.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Portfolio</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">Featured<br /><span className="text-brand-400">Projects</span></h1>
            <p className="text-white/50 text-lg font-light max-w-xl">Discover how Hüfel hardware transforms world-class architectural projects.</p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <div className="border-b border-luxury-100 bg-white sticky top-20 z-30">
        <LuxuryContainer className="py-4">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs tracking-wider whitespace-nowrap transition-all ${activeCategory === cat ? 'bg-luxury-900 text-white' : 'bg-luxury-50 text-luxury-600 hover:bg-luxury-100'}`}>
                {cat}
              </button>
            ))}
          </div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, idx) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}>
              <Link href={`/projects/${project.id}`} className="group block">
                <div className="aspect-[4/3] bg-luxury-100 overflow-hidden mb-5">
                  <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-luxury-300" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-luxury-900 group-hover:text-brand-600 transition-colors mb-2">{project.title}</h3>
                <div className="flex items-center gap-4 text-xs text-luxury-400">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {project.location}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {project.year}</span>
                </div>
                <p className="text-xs text-luxury-400 mt-1">{project.architect}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </LuxuryContainer>
    </div>
  );
}
