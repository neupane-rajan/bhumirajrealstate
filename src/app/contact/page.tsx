'use client';

import { Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/company';
import { InquiryForm } from '@/components/InquiryForm';
import { OfficeLocations } from '@/components/OfficeLocations';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c40016]">
          {t('Get in Touch', 'सम्पर्क')}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1a1a1a]">
          {t('Contact Us', 'सम्पर्क गर्नुहोस्')}
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          {t(
            'Visit either of our offices in Kailali, call us directly, or leave a message below.',
            'कैलालीका हाम्रा दुवै कार्यालयमा भेट्नुहोस्, सिधै फोन गर्नुहोस् वा तल सन्देश पठाउनुहोस्।'
          )}
        </p>
      </div>

      {/* Two-Office Interactive Map */}
      <div className="mt-10">
        <OfficeLocations compact />
      </div>

      {/* Direct contact info + inquiry form */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
          <div>
            <h2 className="text-lg font-semibold text-[#1a1a1a]">
              {COMPANY_INFO.nameNe}
            </h2>
            <p className="text-sm text-[#c40016]">{COMPANY_INFO.nameEn}</p>
          </div>

          <div className="space-y-5 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c40016]" />
              <div>
                <p className="font-semibold text-[#1a1a1a]">
                  {t('Phone / WhatsApp', 'फोन / ह्वाट्सएप')}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="rounded-full border border-slate-200 bg-[#fafafa] px-3 py-1 text-xs font-medium text-[#1a1a1a] transition hover:border-[#1a1a1a]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#c40016]" />
              <div>
                <p className="font-semibold text-[#1a1a1a]">
                  {t('Email', 'इमेल')}
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-0.5 inline-block text-[#c40016] hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <InquiryForm />
        </div>
      </div>
    </div>
  );
}
