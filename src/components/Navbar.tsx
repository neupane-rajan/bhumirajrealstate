'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '@/lib/company';
import { useLanguage } from '@/context/LanguageContext';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();

  const links = [
    { href: '/properties', label: t('Properties', 'सम्पत्तिहरू') },
    { href: '/about', label: t('About', 'हाम्रो बारेमा') },
    { href: '/blogs', label: t('Guides', 'लेखहरू') },
    { href: '/contact', label: t('Contact', 'सम्पर्क') },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[88px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Larger Brand Logo (loads home by default) */}
        <Link href="/" className="flex shrink-0 items-center gap-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-small.webp"
            alt={COMPANY_INFO.nameEn}
            className="h-14 w-auto object-contain sm:h-16"
          />
          <div className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-[#1a1a1a] sm:text-xl">
              {lang === 'ne' ? 'भूमिराज रियल इस्टेट' : 'Bhumiraj'}
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c40016] sm:text-xs">
              {lang === 'ne' ? 'प्रा. लि.' : 'Real Estate Pvt. Ltd.'}
            </span>
          </div>
        </Link>

        {/* Centered Desktop Nav */}
        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition ${
                  active
                    ? 'text-[#1a1a1a]'
                    : 'text-slate-600 hover:text-[#1a1a1a]'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-4 -bottom-[1px] h-[2px] rounded-full bg-[#c40016]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-[#1a1a1a] hover:text-[#1a1a1a]"
            aria-label="Toggle language"
          >
            <Globe className="h-4 w-4" />
            {lang === 'en' ? 'नेपाली' : 'EN'}
          </button>

          <a
            href={getWhatsAppUrl('Hello! I would like to inquire about a property.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1a1a] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#c40016]"
          >
            <Phone className="h-4 w-4" />
            {t('WhatsApp', 'ह्वाट्सएप')}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700"
          >
            {lang === 'en' ? 'नेपाली' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-200/70 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-base font-medium ${
                  isActive(link.href)
                    ? 'bg-slate-50 text-[#c40016]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={getWhatsAppUrl('Hello! I would like to inquire about a property.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#128c4b] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              {t('Chat on WhatsApp', 'ह्वाट्सएपमा कुरा गर्नुहोस्')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
