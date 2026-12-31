'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MockBlog } from '@/lib/mockData';
import { useLanguage } from '@/context/LanguageContext';

export function BlogDetailClient({ blog }: { blog: MockBlog | null }) {
  const { lang, t } = useLanguage();

  if (!blog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-slate-600">Article not found.</p>
        <Link
          href="/blogs"
          className="mt-4 inline-block text-sm font-semibold text-[#c40016]"
        >
          ← {t('Back to Blogs', 'लेखहरूमा फर्कनुहोस्')}
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#c40016]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('Back to Blogs', 'लेखहरूमा फर्कनुहोस्')}
      </Link>

      <h1 className="mt-6 text-2xl font-bold text-[#2b2b2b] sm:text-4xl">
        {lang === 'ne' ? blog.titleNp : blog.title}
      </h1>
      <p className="mt-2 text-xs text-slate-400">{blog.createdAt}</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={blog.image}
          alt={blog.title}
          className="h-72 w-full object-cover sm:h-96"
        />
      </div>

      <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-slate-700">
        {lang === 'ne' ? blog.contentNp : blog.content}
      </p>
    </article>
  );
}
