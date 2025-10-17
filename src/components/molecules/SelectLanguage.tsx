"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconChevronDown } from "@tabler/icons-react";
import { useLocale } from '@/lib/i18n/IntlProvider';
import { useRouter } from 'next/navigation';

interface SelectLanguageProps {
  scrolled: boolean;
  selectLink: string;
}

export default function SelectLanguage({ scrolled }: SelectLanguageProps) {
  const [open, setOpen] = useState(false);
  const currentLocale = useLocale();
  const router = useRouter();

  const languages = [
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "en", label: "English", flag: "🇺🇸" },
  ];

  const currentLanguage = languages.find(lang => lang.code === currentLocale) || languages[0];

  const handleLanguageChange = (newLocale: string) => {
    // Cambiar idioma usando query parameter
    const url = new URL(window.location.href);
    url.searchParams.set('lang', newLocale);
    
    // Navegar a la misma página con el nuevo idioma
    router.push(url.pathname + url.search);
    router.refresh();
    
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
          scrolled
            ? "border-white/20 bg-white/5"
            : "border-white/10 bg-transparent"
        }`}
      >
        <span className="text-sm">{currentLanguage.flag}</span>
        <span className="text-sm font-medium">{currentLanguage.code.toUpperCase()}</span>
        <IconChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg overflow-hidden shadow-xl min-w-[150px]"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full px-4 py-2 text-sm text-left hover:bg-white/10 transition-colors flex items-center gap-2 ${
                  currentLocale === lang.code ? "bg-white/5" : ""
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

