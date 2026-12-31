'use client';

import { useState } from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '@/lib/company';
import { useLanguage } from '@/context/LanguageContext';

export function OfficeLocations({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState(COMPANY_INFO.offices[0].id);
  const activeOffice =
    COMPANY_INFO.offices.find((o) => o.id === activeId) ??
    COMPANY_INFO.offices[0];

  return (
    <section className={compact ? '' : 'border-t border-slate-200/80 bg-white py-16 sm:py-24'}>
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6'}>
        {!compact && (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c40016]">
                {t('Our Offices', 'हाम्रा कार्यालयहरू')}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1a1a1a] sm:text-3xl">
                {t('Visit us in Pahalmanpur or Dhangadhi', 'पहलमानपुर वा धनगढीमा भेट्नुहोस्')}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-slate-500">
              {t(
                'Two local branches ready to help you inspect plots, verify documents, and close safely.',
                'जग्गा अवलोकन, कागजात जाँच र सुरक्षित कारोबारका लागि हाम्रा दुई स्थानीय कार्यालय।'
              )}
            </p>
          </div>
        )}

        <div className={`${compact ? '' : 'mt-10'} grid gap-6 lg:grid-cols-12`}>
          {/* Office selector cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {COMPANY_INFO.offices.map((office) => {
              const selected = office.id === activeId;
              return (
                <div
                  key={office.id}
                  onClick={() => setActiveId(office.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveId(office.id);
                  }}
                  className={`cursor-pointer rounded-2xl border p-5 transition ${
                    selected
                      ? 'border-[#1a1a1a] bg-[#fafafa] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-block text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          selected ? 'text-[#c40016]' : 'text-slate-400'
                        }`}
                      >
                        {lang === 'ne' ? office.labelNe : office.labelEn}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-[#1a1a1a]">
                        {lang === 'ne' ? office.nameNe : office.nameEn}
                      </h3>
                    </div>
                    <span
                      className={`mt-1 h-2.5 w-2.5 rounded-full transition ${
                        selected ? 'bg-[#c40016]' : 'bg-slate-200'
                      }`}
                    />
                  </div>

                  <p className="mt-2.5 flex items-start gap-2 text-sm text-slate-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{lang === 'ne' ? office.addressNe : office.addressEn}</span>
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>{lang === 'ne' ? office.hoursNe : office.hoursEn}</span>
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3.5">
                    <a
                      href={`tel:${office.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#1a1a1a] transition hover:border-[#1a1a1a]"
                    >
                      <Phone className="h-3 w-3" />
                      {office.phone}
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hello! I would like to visit the ${office.nameEn} office.`,
                        `977${office.phone}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full bg-[#128c4b]/10 px-3 py-1 text-xs font-medium text-[#0e723d] transition hover:bg-[#128c4b]/20"
                    >
                      {t('WhatsApp', 'ह्वाट्सएप')}
                    </a>
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#c40016] hover:underline"
                    >
                      {t('Directions', 'दिशा')}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Map Frame */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <iframe
                key={activeOffice.id}
                title={`Map for ${activeOffice.nameEn}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  activeOffice.mapQuery
                )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
              />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#c40016]">
                    {lang === 'ne' ? activeOffice.labelNe : activeOffice.labelEn}
                  </p>
                  <p className="truncate text-sm font-semibold text-[#1a1a1a]">
                    {lang === 'ne' ? activeOffice.nameNe : activeOffice.nameEn}
                  </p>
                </div>
                <a
                  href={activeOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1a1a1a] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-black"
                >
                  {t('Open Map', 'नक्सा खोल्नुहोस्')}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
