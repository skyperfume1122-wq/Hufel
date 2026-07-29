'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/language-context';
import { Globe, ChevronDown } from 'lucide-react';

export function LanguageSwitcher() {
  const { lang, setLang, availableLangs } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2 py-2 text-xs text-luxury-600 hover:text-luxury-900 transition-colors"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden md:inline">{availableLangs[lang].flag}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 bg-white border border-luxury-100 shadow-luxury-lg min-w-[180px] z-50"
          >
            {Object.entries(availableLangs).map(([code, config]) => (
              <button
                key={code}
                onClick={() => {
                  setLang(code as keyof typeof availableLangs);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  lang === code
                    ? 'bg-luxury-50 text-luxury-900 font-medium'
                    : 'text-luxury-600 hover:bg-luxury-50 hover:text-luxury-900'
                }`}
                dir={config.dir}
              >
                <span className="text-base">{config.flag}</span>
                <span>{config.name}</span>
                {lang === code && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto w-1.5 h-1.5 bg-brand-500 rounded-full"
                  />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
