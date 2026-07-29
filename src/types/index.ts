// ============================================================
// Hüfel - Luxury Hardware Brand
// Comprehensive Type Definitions
// ============================================================

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  country: string;
  website?: string;
  isPartner: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  nameFa: string;
  nameAr: string;
  nameZh: string;
  description: string;
  image: string;
  icon: string;
  parentId?: string;
  subcategories?: Category[];
  productCount: number;
  featured: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  barcode: string;
  brandId: string;
  brand?: Brand;
  categoryId: string;
  category?: Category;
  description: string;
  specifications: Specification[];
  images: string[];
  videoUrl?: string;
  model3dUrl?: string;
  modelUrl?: string;
  pdfUrl?: string;
  cadUrl?: string;
  bimUrl?: string;
  catalogUrl?: string;
  installationGuide?: string;
  installationVideo?: string;
  colors: string[];
  materials: string[];
  dimensions: Dimensions;
  weight: number;
  finish: string[];
  features: string[];
  tags: string[];
  relatedProductIds: string[];
  complementaryProductIds: string[];
  stock: number;
  isNew: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface Specification {
  label: string;
  value: string;
  category?: string;
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
  unit: 'mm' | 'cm' | 'inch';
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  videoUrl?: string;
  link?: string;
  ctaText?: string;
  type: 'hero' | 'slider' | 'promotional' | 'announcement' | 'popup';
  priority: number;
  active: boolean;
  startDate?: string;
  endDate?: string;
  animation?: string;
  createdAt: string;
}

export interface Representative {
  id: string;
  name: string;
  slug: string;
  province: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  mobile: string;
  email: string;
  website?: string;
  workingHours: string;
  manager: string;
  image: string;
  logo: string;
  services: string[];
  brands: string[];
  products: string[];
  active: boolean;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  category: string;
  tags: string[];
  readingTime: number;
  published: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  location: string;
  architect: string;
  images: string[];
  videoUrl?: string;
  beforeAfterImages?: { before: string; after: string }[];
  materials: string[];
  products: string[];
  category: string;
  year: number;
  featured: boolean;
  pdfUrl?: string;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  active: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socialLinks?: { platform: string; url: string }[];
}

export interface Setting {
  id: string;
  key: string;
  value: string;
  type: 'text' | 'image' | 'color' | 'number' | 'boolean' | 'json';
  group: string;
}

export interface SEOData {
  id: string;
  pageSlug: string;
  metaTitle: string;
  metaDescription: string;
  canonical?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
  jsonLd?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  image?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'super_admin' | 'admin' | 'manager' | 'editor' | 'translator' | 'seo_manager' | 'sales_manager' | 'dealer_manager';

export interface Permission {
  id: string;
  role: UserRole;
  module: string;
  canRead: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface FormSubmission {
  id: string;
  type: 'contact' | 'dealer_request' | 'bulk_order' | 'partnership' | 'career' | 'consultation' | 'sample_request' | 'catalog_request';
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  internalNote?: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'document' | '3d_model' | 'audio';
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  alt?: string;
  tags: string[];
  folder: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface Translation {
  id: string;
  key: string;
  fa: string;
  en: string;
  ar: string;
  zh: string;
  section: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  module: string;
  details: string;
  ip: string;
  createdAt: string;
}

export interface ProductComparison {
  productIds: string[];
  createdAt: string;
}

export interface Wishlist {
  productIds: string[];
  createdAt: string;
}
