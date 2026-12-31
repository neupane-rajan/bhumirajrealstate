'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, Phone, Search } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppUrl } from '@/lib/company';
import { PropertyCard, PropertyItem } from '@/components/PropertyCard';
import { OfficeLocations } from '@/components/OfficeLocations';
import { useLanguage } from '@/context/LanguageContext';

export function HomeClient({
  featuredProperties,
}: {
  featuredProperties: PropertyItem[];
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState('');

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/properties?search=${encodeURIComponent(trimmed)}` : '/properties');
  }

  return (
    <div className="bg-white">
      {/* Clean Centered Minimal Hero with subtle architectural grid pattern */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15, 23, 42, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.055) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage:
              'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
          }}
        />

        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c40016]">
            {t('Pahalmanpur · Dhangadhi, Kailali', 'पहलमानपुर · धनगढी, कैलाली')}
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#1a1a1a] sm:text-5xl lg:text-[54px]">
            {t(
              'Find trusted land & homes across Kailali',
              'कैलालीमा भरपर्दो जग्गा र घर खोज्नुहोस्'
            )}
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-500">
            {t(
              'Verified residential plots, houses, and commercial spaces — browse freely and connect directly with our offices.',
              'प्रमाणित आवासीय प्लटिङ, घर तथा व्यावसायिक सम्पत्तिहरू — सिधै हाम्रा कार्यालयहरूसँग सम्पर्क गर्नुहोस्।'
            )}
          </p>

          {/* Centered Search Pill */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-9 flex max-w-xl items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 pl-5 shadow-[0_8px_30px_-14px_rgba(0,0,0,0.12)] transition focus-within:border-[#1a1a1a]"
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                'Search by location, land, or house...',
                'स्थान, जग्गा वा घर खोज्नुहोस्...'
              )}
              className="w-full bg-transparent text-sm text-[#1a1a1a] placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#1a1a1a] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#c40016]"
            >
              {t('Search', 'खोज्नुहोस्')}
            </button>
          </form>

          {/* Quiet Centered Quick Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium">
            <Link
              href="/properties"
              className="inline-flex items-center gap-1 text-[#1a1a1a] transition hover:text-[#c40016]"
            >
              {t('Browse all properties', 'सबै सम्पत्तिहरू हेर्नुहोस्')}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="h-3 w-px bg-slate-200" />
            <a
              href={getWhatsAppUrl('Hello! I would like to inquire about a property.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0e723d] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              {COMPANY_INFO.phones[0]}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c40016]">
              {t('Selected Listings', 'विशेष सूचीहरू')}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1a1a1a] sm:text-3xl">
              {t('Featured Properties', 'विशेष सम्पत्तिहरू')}
            </h2>
          </div>
          <Link
            href="/properties"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#1a1a1a] transition hover:text-[#c40016]"
          >
            {t('View all', 'सबै हेर्नुहोस्')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featuredProperties.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <p className="text-sm text-slate-500">
              {t('No properties published yet.', 'अहिलेसम्म कुनै सम्पत्ति प्रकाशित छैन।')}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Interactive Two-Office Map */}
      <OfficeLocations />
    </div>
  );
}
