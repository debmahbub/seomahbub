'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'bn'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.caseStudies': 'Case Studies',
    'nav.blog': 'Blog',
    'nav.groupBuy': 'Group Buy SEO Tools',
    'nav.toolsList': 'Tools List with Price',
    'nav.comboPackages': 'Buy Combo Packages',
    'nav.singleTools': 'Buy Single Tools',
    'nav.registration': 'Registration',
    'nav.login': 'Login',
    'nav.contact': 'Contact',
    'nav.getFreeAudit': 'Get Free Audit',
    
    // Hero Section
    'hero.title': 'Transform Your Online Presence',
    'hero.subtitle': 'Data-driven SEO strategies that deliver measurable results for your business',
    'hero.cta': 'Get Free SEO Audit',
    'hero.secondaryCta': 'View Our Work',
    
    // Common
    'common.learnMore': 'Learn More',
    'common.readMore': 'Read More',
    'common.viewAll': 'View All',
    'common.submit': 'Submit',
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
  },
  bn: {
    // Navigation
    'nav.home': 'হোম',
    'nav.about': 'আমাদের সম্পর্কে',
    'nav.services': 'সেবাসমূহ',
    'nav.portfolio': 'পোর্টফোলিও',
    'nav.caseStudies': 'কেস স্টাডি',
    'nav.blog': 'ব্লগ',
    'nav.groupBuy': 'গ্রুপ বাই SEO টুলস',
    'nav.toolsList': 'টুলস লিস্ট ও মূল্য',
    'nav.comboPackages': 'কম্বো প্যাকেজ কিনুন',
    'nav.singleTools': 'সিঙ্গেল টুল কিনুন',
    'nav.registration': 'রেজিস্ট্রেশন',
    'nav.login': 'লগইন',
    'nav.contact': 'যোগাযোগ',
    'nav.getFreeAudit': 'ফ্রি SEO অডিট নিন',
    
    // Hero Section
    'hero.title': 'আপনার অনলাইন উপস্থিতি পরিবর্তন করুন',
    'hero.subtitle': 'আপনার ব্যবসার জন্য পরিমাপযোগ্য ফলাফল দেয় এমন ডেটা-চালিত SEO কৌশল',
    'hero.cta': 'ফ্রি SEO অডিট নিন',
    'hero.secondaryCta': 'আমাদের কাজ দেখুন',
    
    // Common
    'common.learnMore': 'আরও জানুন',
    'common.readMore': 'আরও পড়ুন',
    'common.viewAll': 'সব দেখুন',
    'common.submit': 'জমা দিন',
    'common.loading': 'লোড হচ্ছে...',
    'common.error': 'একটি ত্রুটি ঘটেছে',
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'bn')) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  if (!mounted) return null

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
