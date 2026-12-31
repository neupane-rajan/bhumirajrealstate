import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Check,
  MapPin,
  Maximize2,
} from 'lucide-react';
import { getPublishedPropertyById } from '@/lib/data';
import { formatPrice } from '@/components/PropertyCard';
import { InquiryForm } from '@/components/InquiryForm';
import {
  PlotLayoutMap,
  type PlotItem,
  type PlotLayoutRow,
} from '@/components/PlotLayoutMap';

export const instant = false;

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numId = Number(id);
  if (Number.isNaN(numId)) notFound();

  const property = await getPublishedPropertyById(numId);

  if (!property) {
    notFound();
  }

  const images =
    property.images.length > 0
      ? property.images.map((img) => img.image_url)
      : [
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
        ];

  const plotProperty = property as {
    plots?: PlotItem[];
    plotLayout?: PlotLayoutRow[];
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/properties"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-[#c40016]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Properties
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Images */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[0]}
              alt={property.title}
              className="h-80 w-full object-cover sm:h-[420px]"
            />
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 p-2">
                {images.slice(1, 5).map((img, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={idx}
                    src={img}
                    alt={`${property.title} ${idx + 2}`}
                    className="h-20 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              {property.category?.name && (
                <span className="rounded-full bg-[#c40016]/10 px-3 py-1 text-xs font-semibold text-[#c40016]">
                  {property.category.name}
                </span>
              )}
              {property.status?.name && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {property.status.name}
                </span>
              )}
              {property.isFeatured && (
                <span className="rounded-full bg-[#2b2b2b] px-3 py-1 text-xs font-semibold text-white">
                  Featured
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold text-[#1f1f1f] sm:text-3xl">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-[#c40016]" />
              {property.address}
            </p>

            <p className="mt-4 text-2xl font-extrabold text-[#c40016]">
              {formatPrice(property.price)}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-100 py-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">Bedrooms</p>
                <p className="mt-1 flex items-center gap-1.5 font-semibold text-[#1f1f1f]">
                  <BedDouble className="h-4 w-4 text-[#c40016]" />
                  {property.bedrooms ?? 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Bathrooms</p>
                <p className="mt-1 flex items-center gap-1.5 font-semibold text-[#1f1f1f]">
                  <Bath className="h-4 w-4 text-[#c40016]" />
                  {property.bathrooms ?? 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Area / Size</p>
                <p className="mt-1 flex items-center gap-1.5 font-semibold text-[#1f1f1f]">
                  <Maximize2 className="h-4 w-4 text-[#c40016]" />
                  {property.area || 'N/A'}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-bold text-slate-900">Description</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {property.description || 'No description provided.'}
              </p>
            </div>

            {property.property_amenities.length > 0 && (
              <div className="mt-6">
                <h2 className="text-lg font-bold text-slate-900">
                  Amenities &amp; Features
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {property.property_amenities.map((pa, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <Check className="h-4 w-4 text-[#c40016]" />
                      <span>{pa.amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {plotProperty.plots && plotProperty.plots.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-6">
                <h2 className="mb-4 text-lg font-bold text-[#1a1a1a]">
                  Plot Availability Map
                </h2>
                <PlotLayoutMap
                  propertyTitle={property.title}
                  plots={plotProperty.plots}
                  layout={plotProperty.plotLayout}
                />
              </div>
            )}

            {property.locationLink && (
              <div className="mt-6 border-t border-slate-100 pt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">
                    Location Map
                  </h2>
                  <a
                    href={property.locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#c40016] hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                  <iframe
                    title={`Map for ${property.title}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    className="h-64 w-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Inquiry */}
        <div>
          <InquiryForm
            propertyId={property.id}
            propertyTitle={property.title}
          />
        </div>
      </div>
    </div>
  );
}
