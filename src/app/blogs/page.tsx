'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MOCK_BLOGS } from '@/lib/mockData';
import { useLanguage } from '@/context/LanguageContext';

export default function BlogsPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c40016]">
          {t('Insights & Guides', 'जानकारी तथा लेखहरू')}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#1a1a1a] sm:text-4xl">
          {t('Real Estate Guides', 'रियल इस्टेट निर्देशिका')}
        </h1>
        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          {t(
            'Practical tips for buying land, verifying documents, and investing safely in Kailali.',
            'कैलालीमा सुरक्षित रूपमा जग्गा खरिद, कागजात जाँच र लगानी गर्ने व्यावहारिक जानकारी।'
          )}
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_BLOGS.map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${blog.id}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="aspect-[16/10] overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blog.image}
                alt={blog.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {blog.createdAt}
              </p>
              <h2 className="mt-1.5 text-base font-semibold leading-snug text-[#1a1a1a] transition group-hover:text-[#c40016]">
                {lang === 'ne' ? blog.titleNp : blog.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                {lang === 'ne' ? blog.excerptNp : blog.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-[#1a1a1a] group-hover:text-[#c40016]">
                {t('Read article', 'पूरा पढ्नुहोस्')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
