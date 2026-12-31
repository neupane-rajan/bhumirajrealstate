'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { PropertyCard, type PropertyItem } from '@/components/PropertyCard';
import { useLanguage } from '@/context/LanguageContext';

export function PropertiesClient({
  properties,
  initialSearch,
}: {
  properties: PropertyItem[];
  initialSearch: string;
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState(initialSearch);
  const [category, setCategory] = useState('ALL');

  const categories = [
    'ALL',
    ...Array.from(
      new Set(
        properties
          .map((p) => p.category?.name)
          .filter((name): name is string => Boolean(name))
      )
    ),
  ];

  const filtered =
    category === 'ALL'
      ? properties
      : properties.filter((p) => p.category?.name === category);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed
        ? `/properties?search=${encodeURIComponent(trimmed)}`
        : '/properties'
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c40016]">
            {t('Listings', 'सूचीहरू')}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1a1a1a] sm:text-4xl">
            {t('Properties', 'सम्पत्तिहरू')}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            {t(
              'Browse verified land, plotting projects, houses, and commercial spaces.',
              'प्रमाणित जग्गा, प्लटिङ, घर तथा व्यावसायिक सम्पत्तिहरू हेर्नुहोस्।'
            )}
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex w-full max-w-md items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 pl-4 shadow-2xs transition focus-within:border-[#1a1a1a]"
        >
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search location or title...', 'स्थान वा शीर्षक खोज्नुहोस्...')}
            className="w-full bg-transparent text-sm text-[#1a1a1a] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#1a1a1a] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#c40016]"
          >
            {t('Search', 'खोज्नुहोस्')}
          </button>
        </form>
      </div>

      {/* Category Filter Pills */}
      {categories.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'border-[#1a1a1a] bg-[#1a1a1a] text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
              }`}
            >
              {cat === 'ALL' ? t('All', 'सबै') : cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-white p-14 text-center">
          <p className="text-sm text-slate-500">
            {t(
              'No properties matched your search.',
              'तपाईंको खोजी अनुसार कुनै सम्पत्ति भेटिएन।'
            )}
          </p>
          <Link
            href="/properties"
            onClick={() => {
              setQuery('');
              setCategory('ALL');
            }}
            className="mt-4 inline-block text-xs font-semibold text-[#c40016] hover:underline"
          >
            {t('Clear filters', 'फिल्टर हटाउनुहोस्')}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
