'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-luxury-950 flex items-center justify-center relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-luxury-600/20 rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          className="relative z-10 w-full max-w-md mx-4"
        >
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-white mx-auto mb-4 flex items-center justify-center">
              <span className="text-luxury-950 font-display text-3xl font-light">H</span>
            </div>
            <h1 className="text-2xl font-display font-light text-white tracking-wider">HÜFEL</h1>
            <p className="text-white/40 text-sm mt-2 tracking-wider uppercase">Administrator Panel</p>
          </div>

          {/* Login Form */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8">
            <h2 className="text-lg font-medium text-white mb-6">Sign In</h2>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (email === 'admin@hufel.com' && password === 'admin') {
                setIsAuthenticated(true);
              }
            }} className="space-y-5">
              <div>
                <label className="block text-xs text-white/50 tracking-wider uppercase mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@hufel.com"
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 outline-none focus:border-brand-500 transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/50 tracking-wider uppercase mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 outline-none focus:border-brand-500 transition-colors text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 border-white/30 bg-white/5 text-brand-600 focus:ring-brand-500" />
                  <span className="text-xs text-white/50">Remember me</span>
                </label>
                <button type="button" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white text-sm tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
              >
                Sign In <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-xs text-white/30 text-center">
                Demo: admin@hufel.com / admin
              </p>
            </div>
          </div>

          <p className="text-center mt-6">
            <Link href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">
              ← Back to Website
            </Link>
          </p>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
