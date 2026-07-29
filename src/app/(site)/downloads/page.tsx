'use client';

import { motion } from 'framer-motion';
import { LuxuryContainer, SectionTitle } from '@/components/ui/luxury-container';
import { Download, FileText, Grid3X3, BookOpen, Video, FileCode, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const downloads = [
  { icon: BookOpen, title: 'Product Catalog 2024', description: 'Complete product catalog with specifications and technical details. 280 pages.', size: '24 MB', format: 'PDF' },
  { icon: FileText, title: 'Installation Manuals', description: 'Comprehensive installation guides for all product categories.', size: '12 MB', format: 'PDF' },
  { icon: Grid3X3, title: 'CAD Libraries', description: 'Full CAD library in DWG and DXF formats for all products.', size: '156 MB', format: 'DWG' },
  { icon: FileCode, title: 'BIM Objects', description: 'Revit families and BIM objects for architectural planning.', size: '89 MB', format: 'RVT' },
  { icon: Video, title: 'Video Tutorials', description: 'Step-by-step video guides for installation and maintenance.', size: '--', format: 'MP4' },
  { icon: FileText, title: 'Technical Drawings', description: 'Detailed technical drawings and specifications sheets.', size: '45 MB', format: 'PDF' },
];

export default function DownloadsPage() {
  return (
    <div className="pt-24">
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Resources</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">Download<br /><span className="text-brand-400">Center</span></h1>
            <p className="text-white/50 text-lg font-light max-w-xl">Access catalogs, CAD files, BIM objects, installation guides, and technical documentation.</p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {downloads.map((item, idx) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
              className="group bg-white border border-luxury-100 p-8 hover:border-luxury-900 transition-all duration-300">
              <item.icon className="w-10 h-10 text-brand-500 mb-6" />
              <h3 className="text-lg font-medium text-luxury-900 mb-2">{item.title}</h3>
              <p className="text-sm text-luxury-500 leading-relaxed mb-6">{item.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-luxury-100">
                <div className="flex items-center gap-2 text-xs text-luxury-400">
                  <span className="bg-luxury-50 px-2 py-0.5">{item.format}</span>
                  <span>{item.size}</span>
                </div>
                <button className="flex items-center gap-1 text-xs text-luxury-900 hover:text-brand-600 transition-colors font-medium">
                  Download <Download className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-luxury-50 border border-luxury-100 text-center">
          <p className="text-sm text-luxury-500 mb-4">Need a specific file or format?</p>
          <Link href="/contact" className="btn-luxury-outline inline-flex items-center gap-2">
            Request Document <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </LuxuryContainer>
    </div>
  );
}
