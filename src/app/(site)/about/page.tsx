'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LuxuryContainer, SectionTitle } from '@/components/ui/luxury-container';
import { 
  Award, Shield, Factory, Globe2, Users, Microscope, 
  ChevronRight, Building2, CheckCircle, Star, TrendingUp 
} from 'lucide-react';

const stats = [
  { value: '25+', label: 'Years of Excellence', icon: Award },
  { value: '150+', label: 'Premium Products', icon: Star },
  { value: '50+', label: 'Countries', icon: Globe2 },
  { value: '10K+', label: 'Projects Delivered', icon: Building2 },
];

const values = [
  {
    icon: Shield,
    title: 'Uncompromising Quality',
    description: 'Every product undergoes rigorous testing to meet the highest standards of durability and performance.',
  },
  {
    icon: Microscope,
    title: 'Innovation First',
    description: 'Our R&D team continuously pushes the boundaries of hardware engineering and design.',
  },
  {
    icon: Users,
    title: 'Customer Centric',
    description: 'We partner with architects and designers to create solutions that exceed expectations.',
  },
  {
    icon: Factory,
    title: 'Sustainable Manufacturing',
    description: 'Our facilities run on renewable energy with zero-waste production processes.',
  },
];

const timeline = [
  { year: '2000', title: 'Foundation', description: 'Hüfel established in Berlin, Germany with a vision to redefine luxury hardware.' },
  { year: '2005', title: 'International Expansion', description: 'Opened offices in 15 countries across Europe and Asia.' },
  { year: '2010', title: 'Innovation Hub', description: 'Launched state-of-the-art R&D facility with 50+ engineers.' },
  { year: '2015', title: 'Sustainability Pledge', description: 'Achieved carbon-neutral manufacturing certification.' },
  { year: '2020', title: 'Digital Transformation', description: 'Launched BIM and CAD libraries for architects worldwide.' },
  { year: '2024', title: 'Global Leadership', description: 'Named among top 5 luxury hardware brands globally.' },
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <div className="bg-luxury-950 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(171,132,96,0.5) 0%, transparent 60%)' }} />
        <LuxuryContainer className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">About Hüfel</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">
              Crafting the Future of<br />
              <span className="text-brand-400">Luxury Hardware</span>
            </h1>
            <p className="text-white/50 text-lg font-light max-w-2xl leading-relaxed">
              Since 2000, Hüfel has been at the forefront of architectural hardware innovation, 
              combining German engineering precision with timeless design aesthetics.
            </p>
          </motion.div>
        </LuxuryContainer>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-luxury-100">
        <LuxuryContainer className="py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-brand-500 mx-auto mb-4" />
                <div className="stat-number text-luxury-900">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </LuxuryContainer>
      </div>

      {/* Story */}
      <LuxuryContainer className="py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-subtitle">Our Story</p>
            <h2 className="section-title text-left mb-6">
              Where Precision Meets<br />
              <span className="text-brand-600">Passion</span>
            </h2>
            <div className="divider-luxury" />
            <p className="text-luxury text-lg leading-relaxed mb-6">
              Founded in Berlin with a vision to transform architectural hardware from mere functionality 
              into an art form, Hüfel has grown from a small workshop into a global leader in luxury fittings.
            </p>
            <p className="text-luxury-500 leading-relaxed mb-8">
              Our journey is defined by an unwavering commitment to quality, innovation, and design excellence. 
              Every Hüfel product embodies decades of engineering expertise, meticulous craftsmanship, and 
              a deep understanding of architectural aesthetics.
            </p>
            <Link href="/contact" className="btn-luxury">
              Get in Touch <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-luxury-100 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-luxury-200 via-brand-100 to-luxury-100 flex items-center justify-center">
                <div className="text-center p-12">
                  <Building2 className="w-16 h-16 text-brand-400 mx-auto mb-6" />
                  <p className="text-luxury-500 text-lg font-light">Berlin Headquarters</p>
                  <div className="w-12 h-0.5 bg-brand-500 mx-auto mt-4" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-luxury-200 -z-10" />
          </motion.div>
        </div>
      </LuxuryContainer>

      {/* Values */}
      <div className="bg-luxury-50 py-24">
        <LuxuryContainer>
          <SectionTitle title="Our Values" subtitle="What Drives Us" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 border border-luxury-100"
              >
                <value.icon className="w-10 h-10 text-brand-500 mb-6" />
                <h3 className="text-lg font-medium text-luxury-900 mb-3">{value.title}</h3>
                <p className="text-sm text-luxury-500 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </LuxuryContainer>
      </div>

      {/* Timeline */}
      <LuxuryContainer className="py-24">
        <SectionTitle title="Our Journey" subtitle="Timeline of Excellence" />
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-luxury-200" />
          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-20"
              >
                <div className="absolute left-4 w-9 h-9 bg-luxury-900 flex items-center justify-center">
                  <span className="text-white text-xs font-medium">{item.year}</span>
                </div>
                <h3 className="text-lg font-medium text-luxury-900 mb-1">{item.title}</h3>
                <p className="text-sm text-luxury-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </LuxuryContainer>

      {/* CTA */}
      <div className="bg-luxury-950 text-white py-20">
        <LuxuryContainer className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Join Our Journey</p>
            <h2 className="text-4xl md:text-5xl font-display font-light text-white mb-6">
              Be Part of Something<br />
              <span className="text-brand-400">Extraordinary</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-luxury bg-brand-600 hover:bg-brand-700 text-white px-10 py-4">
                Contact Us
              </Link>
              <Link href="/careers" className="btn-luxury-outline border-white/20 text-white hover:bg-white hover:text-luxury-900 px-10 py-4">
                View Careers
              </Link>
            </div>
          </motion.div>
        </LuxuryContainer>
      </div>
    </div>
  );
}
