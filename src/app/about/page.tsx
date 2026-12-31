'use client';

import Link from 'next/link';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '@/lib/company';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/founder.webp"
              alt={COMPANY_INFO.nameEn}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#c40016]">
            {t('About Us', 'हाम्रो बारेमा')}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2b2b2b]">
            {t(COMPANY_INFO.nameEn, COMPANY_INFO.nameNe)}
          </h1>
          <p className="mt-4 leading-relaxed text-slate-600">
            {t(
              'Bhumiraj Real Estate Pvt. Ltd. has been serving Nepal’s real estate sector for over 10 years with integrity, transparency, and customer-first consulting.',
              COMPANY_INFO.aboutNe
            )}
          </p>
          <p className="mt-3 leading-relaxed text-slate-600">
            {t(
              'Our mission is to help every client find safe, verified, and high-value land, homes, and commercial properties.',
              COMPANY_INFO.missionNe
            )}
          </p>

          <div className="mt-6 space-y-2.5 text-sm text-slate-700">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#c40016]" />
              {COMPANY_INFO.address}
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#c40016]" />
              {t('10+ Years of Experience', '१०+ वर्षको अनुभव')}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/properties"
              className="rounded-full bg-[#c40016] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8a000e]"
            >
              {t('Browse Properties', 'सम्पत्तिहरू हेर्नुहोस्')}
            </Link>
            <a
              href={getWhatsAppUrl('Hello! I would like to know more about Bhumiraj Real Estate.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#128c4b] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e723d]"
            >
              <Phone className="h-4 w-4" />
              {t('WhatsApp', 'ह्वाट्सएप')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
