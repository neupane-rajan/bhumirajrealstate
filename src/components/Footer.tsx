'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/company';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-slate-200/80 bg-[#1f1f1f] text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-small.webp"
              alt={COMPANY_INFO.nameEn}
              className="h-9 w-auto rounded bg-white p-1"
            />
            <div>
              <h3 className="text-sm font-bold text-white">
                {lang === 'ne' ? COMPANY_INFO.nameNe : COMPANY_INFO.nameEn}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === 'ne' ? COMPANY_INFO.nameEn : COMPANY_INFO.nameNe}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {t(
              '10+ years of trusted real estate experience in land, homes, and plotting across Kailali.',
              COMPANY_INFO.tagline
            )}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
            {t('Explore', 'अन्वेषण')}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li>
              <Link href="/" className="transition hover:text-white">
                {t('Home', 'गृहपृष्ठ')}
              </Link>
            </li>
            <li>
              <Link href="/properties" className="transition hover:text-white">
                {t('Properties', 'सम्पत्तिहरू')}
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-white">
                {t('About Us', 'हाम्रो बारेमा')}
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="transition hover:text-white">
                {t('Blogs & Guides', 'लेख तथा जानकारी')}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-white">
                {t('Contact', 'सम्पर्क')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
            {t('Contact', 'सम्पर्क')}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c40016]" />
              <span>{COMPANY_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#c40016]" />
              <span>{COMPANY_INFO.phones.join(' / ')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#c40016]" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                {COMPANY_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>© 2026 {COMPANY_INFO.nameEn}. All rights reserved.</span>
          <Link href="/admin" className="transition hover:text-slate-300">
            {t('Admin Login', 'एडमिन लगइन')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
