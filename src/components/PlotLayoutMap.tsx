'use client';

import { useState } from 'react';
import { Phone, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getWhatsAppUrl } from '@/lib/company';

export type PlotStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD';

export interface PlotItem {
  id: number;
  plotNumber: string;
  area: number | null;
  areaUnit?: string;
  price: number | null;
  status: PlotStatus;
  facing?: string | null;
  roadAccess?: string | null;
}

export type PlotLayoutRow =
  | { type: 'plots'; plotIds: number[] }
  | { type: 'road'; labelEn: string; labelNe?: string };

interface PlotLayoutMapProps {
  propertyTitle: string;
  plots: PlotItem[];
  layout?: PlotLayoutRow[] | null;
}

function formatLakhs(price: number | null, lang: 'en' | 'ne') {
  if (price === null || price === undefined) {
    return lang === 'ne' ? 'सम्पर्क गर्नुहोस्' : 'Contact for Price';
  }
  const lakhs = price / 100000;
  if (Number.isInteger(lakhs)) {
    return lang === 'ne' ? `रु. ${lakhs} लाख` : `Rs. ${lakhs} Lakh`;
  }
  return lang === 'ne'
    ? `रु. ${lakhs.toFixed(1)} लाख`
    : `Rs. ${lakhs.toFixed(1)} Lakh`;
}

export function PlotLayoutMap({
  propertyTitle,
  plots,
  layout,
}: PlotLayoutMapProps) {
  const { lang, t } = useLanguage();
  const [view, setView] = useState<'map' | 'grid' | 'list'>('map');
  const [selected, setSelected] = useState<PlotItem | null>(null);

  const total = plots.length;
  const available = plots.filter((p) => p.status === 'AVAILABLE').length;
  const reserved = plots.filter((p) => p.status === 'RESERVED').length;
  const sold = plots.filter((p) => p.status === 'SOLD').length;

  const pctAvailable = total ? (available / total) * 100 : 0;
  const pctReserved = total ? (reserved / total) * 100 : 0;
  const pctSold = total ? (sold / total) * 100 : 0;

  const statusMeta = (status: PlotStatus) => {
    if (status === 'AVAILABLE') {
      return {
        label: t('Available', 'उपलब्ध'),
        card: 'border-[#128c4b] bg-[#f2fbf6] hover:bg-[#e5f7ed]',
        text: 'text-[#0e723d]',
        badge: 'bg-[#128c4b]/10 text-[#0e723d]',
      };
    }
    if (status === 'RESERVED') {
      return {
        label: t('Booked', 'बुक भएको'),
        card: 'border-[#c2590a] bg-[#fff8ef] hover:bg-[#ffeed9]',
        text: 'text-[#b44f06]',
        badge: 'bg-[#c2590a]/10 text-[#b44f06]',
      };
    }
    return {
      label: t('Sold', 'बिक्री भइसकेको'),
      card: 'border-[#7c8594] bg-[#eceff3] hover:bg-[#e2e6ec]',
      text: 'text-[#4e5664]',
      badge: 'bg-[#5a6270]/15 text-[#4e5664]',
    };
  };

  // Fallback rows if no custom layout is defined
  const resolvedLayout: PlotLayoutRow[] =
    layout && layout.length > 0
      ? layout
      : [{ type: 'plots', plotIds: plots.map((p) => p.id) }];

  const plotMap = new Map(plots.map((p) => [p.id, p]));

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#1a1a1a] bg-white px-4 py-3">
          <p className="text-2xl font-bold text-[#1a1a1a]">{total}</p>
          <p className="text-xs text-slate-500">{t('Total Plots', 'सबै प्लट')}</p>
        </div>
        <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#128c4b] bg-white px-4 py-3">
          <p className="text-2xl font-bold text-[#128c4b]">{available}</p>
          <p className="text-xs text-slate-500">{t('Available', 'उपलब्ध')}</p>
        </div>
        <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#c2590a] bg-white px-4 py-3">
          <p className="text-2xl font-bold text-[#c2590a]">{reserved}</p>
          <p className="text-xs text-slate-500">{t('Booked', 'बुक भएको')}</p>
        </div>
        <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#5a6270] bg-white px-4 py-3">
          <p className="text-2xl font-bold text-[#5a6270]">{sold}</p>
          <p className="text-xs text-slate-500">{t('Sold', 'बिक्री भइसकेको')}</p>
        </div>
      </div>

      {/* Proportional Status Bar */}
      <div className="mt-4 flex h-2 w-full gap-1 overflow-hidden rounded-full bg-slate-100">
        {pctAvailable > 0 && (
          <div
            className="h-full rounded-full bg-[#128c4b]"
            style={{ width: `${pctAvailable}%` }}
          />
        )}
        {pctReserved > 0 && (
          <div
            className="h-full rounded-full bg-[#c2590a]"
            style={{ width: `${pctReserved}%` }}
          />
        )}
        {pctSold > 0 && (
          <div
            className="h-full rounded-full bg-[#6d7684]"
            style={{ width: `${pctSold}%` }}
          />
        )}
      </div>

      {/* Controls & Legend */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          {(['map', 'grid', 'list'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setView(mode)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                view === mode
                  ? 'bg-white text-[#1a1a1a] shadow-2xs'
                  : 'text-slate-500 hover:text-[#1a1a1a]'
              }`}
            >
              {mode === 'map'
                ? t('Map', 'नक्सा')
                : mode === 'grid'
                ? t('Grid', 'ग्रिड')
                : t('List', 'सूची')}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#128c4b]" />
            {t('Available', 'उपलब्ध')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c2590a]" />
            {t('Booked', 'बुक भएको')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#6d7684]" />
            {t('Sold', 'बिक्री भइसकेको')}
          </span>
        </div>
      </div>

      {/* Map View (matches screenshot) */}
      {view === 'map' && (
        <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-[#f8faf8] p-3.5 sm:p-5">
          {resolvedLayout.map((row, rowIndex) => {
            if (row.type === 'road') {
              return (
                <div
                  key={`road-${rowIndex}`}
                  className="relative flex h-11 items-center justify-center rounded-lg bg-[#68707d] px-4"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-white/55"
                  />
                  <span className="relative rounded-full bg-[#4f5662] px-4 py-1 text-xs font-semibold text-white shadow-xs">
                    {lang === 'ne' ? row.labelNe || row.labelEn : row.labelEn}
                  </span>
                </div>
              );
            }

            const rowPlots = row.plotIds
              .map((id) => plotMap.get(id))
              .filter(Boolean) as PlotItem[];

            return (
              <div
                key={`plots-${rowIndex}`}
                className="grid gap-2.5"
                style={{
                  gridTemplateColumns: 'repeat(auto-fit, minmax(124px, 1fr))',
                }}
              >
                {rowPlots.map((plot) => {
                  const meta = statusMeta(plot.status);
                  const isSold = plot.status === 'SOLD';
                  return (
                    <button
                      key={plot.id}
                      type="button"
                      onClick={() => setSelected(plot)}
                      className={`flex min-h-[108px] flex-col items-center justify-center rounded-xl border-2 px-3 py-3 text-center leading-snug transition ${meta.card}`}
                    >
                      <span
                        className={`text-sm font-bold sm:text-base ${
                          isSold
                            ? 'text-[#4e5664] line-through'
                            : 'text-[#1a1a1a]'
                        }`}
                      >
                        {plot.plotNumber}
                      </span>
                      {plot.area !== null && (
                        <span className="mt-0.5 text-[11px] text-slate-600">
                          {plot.area} {plot.areaUnit || t('Dhur', 'धुर')}
                        </span>
                      )}
                      {!isSold && (
                        <span className="mt-0.5 text-xs font-semibold text-[#1a1a1a]">
                          {formatLakhs(plot.price, lang)}
                        </span>
                      )}
                      <span className={`mt-1 text-[11px] font-semibold ${meta.text}`}>
                        {meta.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* Grid View */}
      {view === 'grid' && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {plots.map((plot) => {
            const meta = statusMeta(plot.status);
            return (
              <button
                key={plot.id}
                type="button"
                onClick={() => setSelected(plot)}
                className={`rounded-xl border-2 p-4 text-left transition ${meta.card}`}
              >
                <p
                  className={`text-base font-bold ${
                    plot.status === 'SOLD'
                      ? 'text-[#4e5664] line-through'
                      : 'text-[#1a1a1a]'
                  }`}
                >
                  {plot.plotNumber}
                </p>
                {plot.area !== null && (
                  <p className="mt-0.5 text-xs text-slate-600">
                    {plot.area} {plot.areaUnit || t('Dhur', 'धुर')}
                  </p>
                )}
                <p className="mt-2 text-xs font-semibold text-[#1a1a1a]">
                  {plot.status === 'SOLD' ? '—' : formatLakhs(plot.price, lang)}
                </p>
                <p className={`mt-1 text-[11px] font-semibold ${meta.text}`}>
                  {meta.label}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{t('Plot', 'प्लट')}</th>
                <th className="px-4 py-3">{t('Area', 'क्षेत्रफल')}</th>
                <th className="px-4 py-3">{t('Price', 'मूल्य')}</th>
                <th className="px-4 py-3">{t('Status', 'अवस्था')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {plots.map((plot) => {
                const meta = statusMeta(plot.status);
                return (
                  <tr
                    key={plot.id}
                    onClick={() => setSelected(plot)}
                    className="cursor-pointer hover:bg-slate-50"
                  >
                    <td
                      className={`px-4 py-3 font-semibold ${
                        plot.status === 'SOLD'
                          ? 'text-slate-400 line-through'
                          : 'text-[#1a1a1a]'
                      }`}
                    >
                      {plot.plotNumber}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {plot.area !== null
                        ? `${plot.area} ${plot.areaUnit || t('Dhur', 'धुर')}`
                        : '—'}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#1a1a1a]">
                      {plot.status === 'SOLD'
                        ? '—'
                        : formatLakhs(plot.price, lang)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}
                      >
                        {meta.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-3 text-xs text-slate-500">
        {t('Click any plot to view details.', 'विवरण हेर्न प्लटमा थिच्नुहोस्।')}
      </p>

      {/* Plot Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                  {t('Plot Details', 'प्लट विवरण')}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[#1a1a1a]">
                  {selected.plotNumber}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1a1a1a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 border-y border-slate-100 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Status', 'अवस्था')}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    statusMeta(selected.status).badge
                  }`}
                >
                  {statusMeta(selected.status).label}
                </span>
              </div>
              {selected.area !== null && (
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('Area', 'क्षेत्रफल')}</span>
                  <span className="font-semibold text-[#1a1a1a]">
                    {selected.area} {selected.areaUnit || t('Dhur', 'धुर')}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Price', 'मूल्य')}</span>
                <span className="font-semibold text-[#1a1a1a]">
                  {selected.status === 'SOLD'
                    ? '—'
                    : formatLakhs(selected.price, lang)}
                </span>
              </div>
            </div>

            {selected.status !== 'SOLD' && (
              <a
                href={getWhatsAppUrl(
                  `Hello! I am interested in Plot ${selected.plotNumber} of "${propertyTitle}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#128c4b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e723d]"
              >
                <Phone className="h-4 w-4" />
                {t('Inquire on WhatsApp', 'ह्वाट्सएपमा सोधपुछ गर्नुहोस्')}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
