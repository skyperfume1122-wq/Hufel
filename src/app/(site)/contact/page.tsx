'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuxuryContainer } from '@/components/ui/luxury-container';
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle, 
  MessageSquare, ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', subject: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Your message has been sent successfully!');
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Header */}
      <div className="bg-luxury-950 text-white py-24">
        <LuxuryContainer>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-brand-400 tracking-[0.3em] text-sm uppercase mb-4">Contact</p>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6">
              Let&apos;s Create<br />
              <span className="text-brand-400">Together</span>
            </h1>
            <p className="text-white/50 text-lg font-light max-w-xl">
              Whether you&apos;re an architect, designer, or homeowner, we&apos;re here to help you find the perfect hardware solutions.
            </p>
          </motion.div>
        </LuxuryContainer>
      </div>

      <LuxuryContainer className="py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            {[
              { icon: MapPin, label: 'Visit Us', value: 'Friedrichstrabe 142\n10117 Berlin, Germany' },
              { icon: Phone, label: 'Call Us', value: '+49 30 1234 5678', href: 'tel:+493012345678' },
              { icon: Mail, label: 'Email Us', value: 'info@hufel.com', href: 'mailto:info@hufel.com' },
              { icon: Clock, label: 'Working Hours', value: 'Mon - Fri: 9:00 - 18:00\nSat: 10:00 - 14:00' },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 bg-luxury-50 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-brand-500" />
                </div>
                <div>
                  <p className="text-xs text-luxury-400 tracking-wider uppercase mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-luxury-900 hover:text-brand-600 transition-colors whitespace-pre-line">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-luxury-900 whitespace-pre-line">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Quick Links */}
            <div className="pt-8 border-t border-luxury-100">
              <p className="text-xs text-luxury-400 tracking-wider uppercase mb-4">Quick Links</p>
              <div className="space-y-3">
                {[
                  { label: 'Find a Representative', href: '/representatives' },
                  { label: 'Request a Catalog', href: '/downloads' },
                  { label: 'Technical Support', href: '/faq' },
                  { label: 'Become a Partner', href: '/careers' },
                ].map(link => (
                  <Link key={link.label} href={link.href} className="flex items-center gap-2 text-sm text-luxury-600 hover:text-brand-600 transition-colors">
                    <ChevronRight className="w-3 h-3" /> {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="text-center py-20 bg-luxury-50 border border-luxury-100">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-luxury-900 mb-2">Message Sent!</h3>
                  <p className="text-luxury-500 text-sm">We&apos;ll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-luxury-outline mt-6">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs text-luxury-500 tracking-wider uppercase mb-2">Full Name *</label>
                      <input
                        type="text" required
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-luxury-500 tracking-wider uppercase mb-2">Email *</label>
                      <input
                        type="email" required
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-luxury-500 tracking-wider uppercase mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-luxury-500 tracking-wider uppercase mb-2">Company</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({...formData, company: e.target.value})}
                        className="w-full px-4 py-3 border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-white text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-luxury-500 tracking-wider uppercase mb-2">Subject *</label>
                    <select
                      required
                      value={formData.subject}
                      onChange={e => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 py-3 border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-white text-sm"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="product">Product Information</option>
                      <option value="project">Project Consultation</option>
                      <option value="order">Bulk Order</option>
                      <option value="partnership">Partnership</option>
                      <option value="support">Technical Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-luxury-500 tracking-wider uppercase mb-2">Message *</label>
                    <textarea
                      required rows={5}
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 border border-luxury-200 outline-none focus:border-luxury-900 transition-colors bg-white text-sm resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-luxury w-full justify-center">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </LuxuryContainer>

      {/* Map */}
      <div className="h-[400px] bg-luxury-100">
        <div className="w-full h-full bg-gradient-to-br from-luxury-200 to-luxury-100 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-brand-400 mx-auto mb-4" />
            <p className="text-luxury-500">Berlin, Germany — Friedrichstrabe 142</p>
            <Link href="/representatives" className="text-brand-600 text-sm hover:underline mt-2 inline-block">
              Find local representatives →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
