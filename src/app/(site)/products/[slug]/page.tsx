'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { LuxuryContainer, SectionTitle } from '@/components/ui/luxury-container';
import { allProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { 
  ArrowLeft, Star, Download, Share2, Heart, Printer, 
  ChevronRight, Check, FileText, Ruler, Package, 
  Shield, Rotate3D, Maximize, ZoomIn, Grid3X3,
  Play, Camera, File, Box, Eye, Info
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const product = allProducts.find(p => p.slug === params.slug);
  const [activeTab, setActiveTab] = useState('gallery');
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="pt-32 pb-16 text-center">
        <p className="text-luxury-500">Product not found</p>
        <Link href="/products" className="btn-luxury-outline mt-4 inline-flex">Back to Products</Link>
      </div>
    );
  }

  const category = categories.find(c => c.id === product.categoryId);
  const brand = brands.find(b => b.id === product.brandId);

  const tabs = [
    { id: 'gallery', label: 'Gallery', icon: Camera },
    { id: '360', label: '360° View', icon: Rotate3D },
    { id: '3d', label: '3D Model', icon: Box },
    { id: 'specs', label: 'Specifications', icon: Ruler },
    { id: 'video', label: 'Video', icon: Play },
    { id: 'downloads', label: 'Downloads', icon: Download },
  ];

  return (
    <div className="pt-24">
      {/* Breadcrumb */}
      <div className="bg-luxury-50 border-b border-luxury-100">
        <LuxuryContainer className="py-4">
          <div className="flex items-center gap-2 text-xs text-luxury-400">
            <Link href="/" className="hover:text-luxury-900 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/products" className="hover:text-luxury-900 transition-colors">Products</Link>
            {category && (
              <>
                <ChevronRight className="w-3 h-3" />
                <Link href={`/categories/${category.slug}`} className="hover:text-luxury-900 transition-colors">{category.name}</Link>
              </>
            )}
            <ChevronRight className="w-3 h-3" />
            <span className="text-luxury-900">{product.name}</span>
          </div>
        </LuxuryContainer>
      </div>

      {/* Product Hero */}
      <LuxuryContainer className="pt-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Tab Navigation */}
            <div className="flex gap-1 mb-6 border-b border-luxury-100 overflow-x-auto">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs tracking-wider uppercase whitespace-nowrap transition-all duration-300 border-b-2 -mb-px ${
                    activeTab === tab.id 
                      ? 'border-luxury-900 text-luxury-900' 
                      : 'border-transparent text-luxury-400 hover:text-luxury-600'
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Gallery Tab */}
            {activeTab === 'gallery' && (
              <div>
                <div className="aspect-square bg-luxury-50 overflow-hidden mb-4 relative group">
                  <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 flex items-center justify-center">
                    <p className="text-luxury-400 text-sm">{product.name}</p>
                  </div>
                  <div className="absolute inset-0 bg-luxury-900/0 group-hover:bg-luxury-900/10 transition-colors duration-500" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="w-10 h-10 bg-white/90 flex items-center justify-center text-luxury-600 hover:text-luxury-900 transition-all">
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button className="w-10 h-10 bg-white/90 flex items-center justify-center text-luxury-600 hover:text-luxury-900 transition-all">
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.slice(0, 8).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 shrink-0 bg-luxury-50 border-2 transition-all duration-300 ${
                        selectedImage === idx ? 'border-luxury-900' : 'border-transparent hover:border-luxury-300'
                      }`}
                    >
                      <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 flex items-center justify-center">
                        <Camera className="w-4 h-4 text-luxury-300" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 360 View Tab */}
            {activeTab === '360' && (
              <div className="aspect-square bg-luxury-50 relative overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-luxury-100 to-luxury-200 flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
                  <div className="text-center">
                    <Rotate3D className="w-12 h-12 text-luxury-300 mx-auto mb-4" />
                    <p className="text-luxury-400 text-sm">Drag to rotate 360°</p>
                  </div>
                </div>
              </div>
            )}

            {/* 3D Tab */}
            {activeTab === '3d' && (
              <div className="aspect-square bg-luxury-950 relative overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white/60">
                    <Box className="w-12 h-12 mx-auto mb-4" />
                    <p className="text-sm">3D Model Viewer</p>
                    <p className="text-xs text-white/30 mt-2">Click and drag to interact</p>
                  </div>
                </div>
              </div>
            )}

            {/* Specs Tab */}
            {activeTab === 'specs' && (
              <div className="bg-luxury-50 p-8">
                <div className="grid grid-cols-1 gap-6">
                  {product.specifications.map((spec, idx) => (
                    <div key={idx} className="flex justify-between items-center pb-3 border-b border-luxury-200 last:border-0">
                      <span className="text-sm text-luxury-500">{spec.label}</span>
                      <span className="text-sm font-medium text-luxury-900">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Video Tab */}
            {activeTab === 'video' && (
              <div className="aspect-video bg-luxury-950 relative overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white/60">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Product Video</p>
                  </div>
                </div>
              </div>
            )}

            {/* Downloads Tab */}
            {activeTab === 'downloads' && (
              <div className="bg-luxury-50 p-8">
                <div className="space-y-4">
                  {[
                    { label: 'Product Catalog', icon: FileText, url: product.pdfUrl },
                    { label: 'CAD Drawing', icon: FileText, url: product.cadUrl },
                    { label: 'BIM Model', icon: Grid3X3, url: product.bimUrl },
                    { label: 'Installation Guide', icon: FileText, url: product.installationGuide },
                  ].filter(d => d.url).map((doc, idx) => (
                    <a
                      key={idx}
                      href={doc.url}
                      className="flex items-center justify-between p-4 bg-white hover:bg-luxury-100 transition-colors border border-luxury-200"
                    >
                      <div className="flex items-center gap-3">
                        <doc.icon className="w-5 h-5 text-brand-600" />
                        <span className="text-sm text-luxury-700">{doc.label}</span>
                      </div>
                      <Download className="w-4 h-4 text-luxury-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right - Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Badges */}
            <div className="flex gap-2 mb-4">
              {product.isNew && <span className="bg-brand-600 text-white text-[10px] tracking-widest uppercase px-3 py-1">New</span>}
              {product.isBestSeller && <span className="bg-luxury-900 text-white text-[10px] tracking-widest uppercase px-3 py-1">Best Seller</span>}
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-light text-luxury-900 mb-2">
              {product.name}
            </h1>

            {/* SKU & Brand */}
            <div className="flex items-center gap-4 text-xs text-luxury-400 mb-6">
              <span>SKU: {product.sku}</span>
              {brand && (
                <span>Brand: <Link href={`/brands/${brand.slug}`} className="text-brand-600 hover:underline">{brand.name}</Link></span>
              )}
              {category && (
                <span>Category: <Link href={`/categories/${category.slug}`} className="text-brand-600 hover:underline">{category.name}</Link></span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-brand-500 fill-brand-500' : 'text-luxury-200'}`} />
                ))}
              </div>
              <span className="text-sm text-luxury-500">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-luxury text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-luxury-50 p-4">
                <p className="text-xs text-luxury-400 mb-1">Material</p>
                <p className="text-sm font-medium text-luxury-900">{product.materials.join(', ')}</p>
              </div>
              <div className="bg-luxury-50 p-4">
                <p className="text-xs text-luxury-400 mb-1">Finish</p>
                <p className="text-sm font-medium text-luxury-900">{product.finish.join(', ')}</p>
              </div>
              <div className="bg-luxury-50 p-4">
                <p className="text-xs text-luxury-400 mb-1">Dimensions</p>
                <p className="text-sm font-medium text-luxury-900">{product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} {product.dimensions.unit}</p>
              </div>
              <div className="bg-luxury-50 p-4">
                <p className="text-xs text-luxury-400 mb-1">Weight</p>
                <p className="text-sm font-medium text-luxury-900">{product.weight} g</p>
              </div>
            </div>

            {/* Available Colors */}
            <div className="mb-8">
              <p className="text-xs tracking-wider uppercase text-luxury-500 mb-3">Available Finishes</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <span key={color} className="px-4 py-2 bg-luxury-50 text-xs text-luxury-700 border border-luxury-200">
                    {color}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mb-8">
              <p className="text-xs tracking-wider uppercase text-luxury-500 mb-3">Features</p>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-luxury-600">
                    <Check className="w-4 h-4 text-brand-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button className="btn-luxury">
                <Heart className="w-4 h-4" /> Add to Wishlist
              </button>
              <button className="btn-luxury-outline">
                <Share2 className="w-4 h-4" /> Share
              </button>
              <button className="btn-luxury-outline">
                <Printer className="w-4 h-4" /> Print
              </button>
              <button className="btn-luxury-outline">
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>

            {/* Warranty */}
            <div className="mt-8 p-4 bg-luxury-50 border border-luxury-100 flex items-center gap-3">
              <Shield className="w-5 h-5 text-brand-500" />
              <span className="text-sm text-luxury-600">25-year warranty · Made in Germany · ISO 9001 certified</span>
            </div>
          </motion.div>
        </div>
      </LuxuryContainer>

      {/* Related Products */}
      <div className="bg-luxury-50 py-16">
        <LuxuryContainer>
          <SectionTitle title="Related Products" subtitle="You May Also Like" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts.filter(p => product.relatedProductIds.includes(p.id) || p.categoryId === product.categoryId)
              .slice(0, 4)
              .map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link href={`/products/${p.slug}`} className="group block card-luxury">
                    <div className="aspect-square bg-luxury-100 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                        <span className="text-luxury-400 text-xs px-4 text-center">{p.name}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-luxury-900 truncate">{p.name}</h3>
                      <p className="text-xs text-luxury-400 mt-1">{p.materials.join(', ')}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </LuxuryContainer>
      </div>
    </div>
  );
}
