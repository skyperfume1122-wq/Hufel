'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuxuryContainer, SectionTitle } from '@/components/ui/luxury-container';
import { 
  MapPin, Phone, Mail, Clock, Navigation, Globe, Search,
  ChevronDown, Star, Building2, User, ArrowRight, Camera
} from 'lucide-react';
import Link from 'next/link';

const provinces = [
  'Tehran', 'Isfahan', 'Mashhad', 'Shiraz', 'Tabriz', 'Ahvaz', 'Qom', 'Karaj',
  'Rasht', 'Kerman', 'Yazd', 'Hamedan', 'Ardabil', 'Sari', 'Bandar Abbas'
];

const representatives = [
  {
    id: 'rep-1',
    name: 'Hüfel Tehran Showroom',
    province: 'Tehran',
    city: 'Tehran',
    address: 'No. 1245, Valiasr Street, Tehran, Iran',
    lat: 35.7219,
    lng: 51.3347,
    phone: '+98 21 1234 5678',
    mobile: '+98 912 345 6789',
    email: 'tehran@hufel.com',
    website: 'https://hufel-tehran.com',
    workingHours: 'Sat - Thu: 9:00 - 18:00',
    manager: 'Amir Hosseini',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation', 'Technical Support', 'Installation Service'],
    brands: ['Hüfel Signature', 'Blum', 'Häfele', 'Hettich'],
    products: ['Handles', 'Hinges', 'Drawer Systems', 'Kitchen Organization'],
    active: true,
  },
  {
    id: 'rep-2',
    name: 'Hüfel Isfahan Branch',
    province: 'Isfahan',
    city: 'Isfahan',
    address: 'Unit 3, No. 89, Chaharbagh Abbasi, Isfahan',
    lat: 32.6546,
    lng: 51.6670,
    phone: '+98 31 2345 6789',
    mobile: '+98 913 456 7890',
    email: 'isfahan@hufel.com',
    website: 'https://hufel-isfahan.com',
    workingHours: 'Sat - Wed: 8:30 - 17:30',
    manager: 'Mohammad Rezaei',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation', 'After Sales Service'],
    brands: ['Hüfel Signature', 'Grass', 'Salice', 'Kesseböhmer'],
    products: ['Hinges', 'Lift Systems', 'Wardrobe Systems', 'Lighting'],
    active: true,
  },
  {
    id: 'rep-3',
    name: 'Hüfel Mashhad Center',
    province: 'Mashhad',
    city: 'Mashhad',
    address: 'Floor 2, No. 456, Ahmadabad Blvd, Mashhad',
    lat: 36.2970,
    lng: 59.6067,
    phone: '+98 51 3456 7890',
    mobile: '+98 914 567 8901',
    email: 'mashhad@hufel.com',
    workingHours: 'Sat - Thu: 9:00 - 19:00',
    manager: 'Ali Ghafouri',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation', 'Technical Support'],
    brands: ['Hüfel Signature', 'Blum', 'Hettich', 'Vibo'],
    products: ['Handles', 'Drawer Systems', 'Accessories'],
    active: true,
  },
  {
    id: 'rep-4',
    name: 'Hüfel Shiraz Gallery',
    province: 'Shiraz',
    city: 'Shiraz',
    address: 'No. 78, Zand Street, Shiraz',
    lat: 29.6099,
    lng: 52.5443,
    phone: '+98 71 4567 8901',
    mobile: '+98 915 678 9012',
    email: 'shiraz@hufel.com',
    workingHours: 'Sat - Wed: 9:00 - 17:00',
    manager: 'Reza Karimi',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation'],
    brands: ['Hüfel Signature', 'Salice', 'Grass'],
    products: ['Handles', 'Hinges', 'Lighting'],
    active: true,
  },
  {
    id: 'rep-5',
    name: 'Hüfel Tabriz Office',
    province: 'Tabriz',
    city: 'Tabriz',
    address: 'No. 234, Imam Khomeini Street, Tabriz',
    lat: 38.0800,
    lng: 46.2919,
    phone: '+98 41 5678 9012',
    mobile: '+98 916 789 0123',
    email: 'tabriz@hufel.com',
    workingHours: 'Sat - Thu: 8:30 - 17:30',
    manager: 'Saeed Alizadeh',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation', 'Technical Support'],
    brands: ['Hüfel Signature', 'Häfele', 'Kesseböhmer'],
    products: ['Kitchen Organization', 'Wardrobe Systems', 'Waste Management'],
    active: true,
  },
  {
    id: 'rep-6',
    name: 'Hüfel Ahvaz Branch',
    province: 'Ahvaz',
    city: 'Ahvaz',
    address: 'Unit 1, No. 567, Pasdaran Blvd, Ahvaz',
    lat: 31.3183,
    lng: 48.6706,
    phone: '+98 61 6789 0123',
    mobile: '+98 917 890 1234',
    email: 'ahvaz@hufel.com',
    workingHours: 'Sat - Wed: 9:00 - 18:00',
    manager: 'Hassan Mousavi',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation'],
    brands: ['Hüfel Signature', 'Blum', 'Vibo'],
    products: ['Handles', 'Hinges', 'Accessories'],
    active: true,
  },
  {
    id: 'rep-7',
    name: 'Hüfel Karaj Center',
    province: 'Karaj',
    city: 'Karaj',
    address: 'No. 890, Shahrake Banafsheh, Karaj',
    lat: 35.8400,
    lng: 50.9391,
    phone: '+98 26 7890 1234',
    mobile: '+98 918 901 2345',
    email: 'karaj@hufel.com',
    workingHours: 'Sat - Thu: 9:00 - 18:00',
    manager: 'Parviz Ebrahimi',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation', 'After Sales Service'],
    brands: ['Hüfel Signature', 'Hettich', 'Grass'],
    products: ['Drawer Systems', 'Lift Systems', 'Lighting'],
    active: true,
  },
  {
    id: 'rep-8',
    name: 'Hüfel Rasht Gallery',
    province: 'Rasht',
    city: 'Rasht',
    address: 'Floor 1, No. 123, Golsar Street, Rasht',
    lat: 37.2809,
    lng: 49.5832,
    phone: '+98 13 8901 2345',
    mobile: '+98 919 012 3456',
    email: 'rasht@hufel.com',
    workingHours: 'Sat - Wed: 8:30 - 17:00',
    manager: 'Sima Jafari',
    image: '',
    logo: '',
    services: ['Showroom', 'Consultation'],
    brands: ['Hüfel Signature', 'Salice', 'Kesseböhmer'],
    products: ['Handles', 'Kitchen Organization', 'Accessories'],
    active: true,
  },
];

// Get unique provinces from data
const availableProvinces = [...new Set(representatives.map(r => r.province))];

export default function RepresentativesPage() {
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedRep, setSelectedRep] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  let filtered = representatives;
  if (selectedProvince) {
    filtered = filtered.filter(r => r.province === selectedProvince);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(r => 
      r.name.toLowerCase().includes(q) || 
      r.city.toLowerCase().includes(q) ||
      r.province.toLowerCase().includes(q)
    );
  }

  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-luxury-950 text-white py-16">
        <LuxuryContainer>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Network</p>
            <h1 className="text-4xl md:text-5xl font-display font-light text-white mb-4">
              Find a Representative
            </h1>
            <p className="text-white/50 text-lg font-light max-w-xl">
              Visit our showrooms and experience Hüfel products firsthand. Our knowledgeable team is ready to assist you.
            </p>
          </motion.div>
        </LuxuryContainer>
      </div>

      {/* Search & Filter */}
      <div className="border-b border-luxury-100 bg-white sticky top-20 z-30">
        <LuxuryContainer className="py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city or representative name..."
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-luxury-50"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              <button
                onClick={() => setSelectedProvince(null)}
                className={`px-4 py-2.5 text-xs tracking-wider whitespace-nowrap transition-all ${
                  !selectedProvince
                    ? 'bg-luxury-900 text-white'
                    : 'bg-luxury-50 text-luxury-600 border border-luxury-200 hover:border-luxury-900'
                }`}
              >
                All Provinces
              </button>
              {availableProvinces.map(province => (
                <button
                  key={province}
                  onClick={() => setSelectedProvince(province)}
                  className={`px-4 py-2.5 text-xs tracking-wider whitespace-nowrap transition-all ${
                    selectedProvince === province
                      ? 'bg-luxury-900 text-white'
                      : 'bg-luxury-50 text-luxury-600 border border-luxury-200 hover:border-luxury-900'
                  }`}
                >
                  {province}
                </button>
              ))}
            </div>
          </div>
        </LuxuryContainer>
      </div>

      {/* Content */}
      <LuxuryContainer className="py-8">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-3">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[600px] bg-luxury-100 sticky top-28 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 relative">
                {/* Iran Map SVG */}
                <svg viewBox="0 0 600 500" className="w-full h-full p-8 opacity-30">
                  <path d="M300,50 L450,100 L500,200 L480,350 L350,450 L200,420 L100,300 L120,150 L200,80 Z" 
                    fill="none" stroke="#1a1a1a" strokeWidth="2" />
                </svg>
                
                {/* Map Markers */}
                {representatives.map(rep => (
                  <button
                    key={rep.id}
                    onClick={() => setSelectedRep(rep.id)}
                    className={`absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center transition-all duration-300 ${
                      selectedRep === rep.id ? 'z-20 scale-150' : 'z-10 hover:scale-125'
                    }`}
                    style={{
                      left: `${((rep.lng - 44) / (63 - 44)) * 100}%`,
                      top: `${((40 - rep.lat) / (40 - 25)) * 100}%`,
                    }}
                  >
                    <div className={`w-full h-full rounded-full flex items-center justify-center ${
                      selectedRep === rep.id 
                        ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/50' 
                        : 'bg-luxury-900 text-white'
                    }`}>
                      <MapPin className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Representative List */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs text-luxury-400 tracking-wider uppercase mb-4">
              {filtered.length} Representatives Found
            </p>
            {filtered.map((rep, idx) => (
              <motion.div
                key={rep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <button
                  onClick={() => setSelectedRep(rep.id)}
                  className={`w-full text-left p-5 border transition-all duration-300 ${
                    selectedRep === rep.id
                      ? 'border-luxury-900 bg-luxury-50'
                      : 'border-luxury-100 bg-white hover:border-luxury-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-luxury-900 flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-luxury-900">{rep.name}</h3>
                      <p className="text-xs text-luxury-400 mt-0.5">{rep.city}, {rep.province}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5">{rep.manager}</span>
                      </div>
                      {selectedRep === rep.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          className="mt-4 pt-4 border-t border-luxury-100 space-y-3"
                        >
                          <div className="flex items-center gap-2 text-xs text-luxury-500">
                            <MapPin className="w-3 h-3 text-brand-500 shrink-0" />
                            {rep.address}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-luxury-500">
                            <Phone className="w-3 h-3 text-brand-500 shrink-0" />
                            {rep.phone}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-luxury-500">
                            <Mail className="w-3 h-3 text-brand-500 shrink-0" />
                            {rep.email}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-luxury-500">
                            <Clock className="w-3 h-3 text-brand-500 shrink-0" />
                            {rep.workingHours}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {rep.services.map(service => (
                              <span key={service} className="text-[10px] bg-luxury-100 text-luxury-600 px-2 py-0.5">
                                {service}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-2 mt-3">
                            <a href={`tel:${rep.phone}`} className="flex-1 text-center py-2 bg-luxury-900 text-white text-xs tracking-wider uppercase hover:bg-luxury-800 transition-colors">
                              Call
                            </a>
                            <a href={`https://maps.google.com/?q=${rep.lat},${rep.lng}`} target="_blank" className="flex-1 text-center py-2 border border-luxury-900 text-luxury-900 text-xs tracking-wider uppercase hover:bg-luxury-50 transition-colors">
                              Direction
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </LuxuryContainer>

      {/* CTA Section */}
      <div className="bg-luxury-950 text-white py-16">
        <LuxuryContainer className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Become a Partner</p>
            <h2 className="text-3xl md:text-4xl font-display font-light text-white mb-4">
              Interested in Becoming a Representative?
            </h2>
            <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-8">
              Join the Hüfel network and offer premium hardware solutions to your clients.
            </p>
            <Link href="/contact" className="btn-luxury bg-brand-600 hover:bg-brand-700 text-white px-10 py-4 inline-flex">
              Apply Now <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </LuxuryContainer>
      </div>
    </div>
  );
}
