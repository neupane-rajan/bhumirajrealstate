import Link from 'next/link';
import { Bath, BedDouble, MapPin, Maximize2 } from 'lucide-react';

export interface PropertyItem {
  id: number;
  title: string;
  address: string;
  price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area: string | null;
  isFeatured: boolean;
  category?: { name: string } | null;
  status?: { name: string } | null;
  images?: { image_url: string }[];
}

export function formatPrice(price: number | null): string {
  if (price === null || price === undefined) {
    return 'Contact for Price';
  }
  return `Rs. ${price.toLocaleString('en-IN')}`;
}

export function PropertyCard({ property }: { property: PropertyItem }) {
  const coverImage =
    property.images?.[0]?.image_url || '/home-hero.webp';

  return (
    <Link
      href={`/properties/${property.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt={property.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {property.status?.name && (
            <span className="rounded-full bg-[#2b2b2b]/85 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              {property.status.name}
            </span>
          )}
          {property.isFeatured && (
            <span className="rounded-full bg-[#c40016] px-2.5 py-0.5 text-[11px] font-medium text-white">
              Featured
            </span>
          )}
        </div>
        <p className="absolute bottom-3 left-3 text-sm font-bold text-white drop-shadow">
          {formatPrice(property.price)}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#c40016]">
          {property.category?.name || 'Property'}
        </p>
        <h3 className="mt-1 line-clamp-1 text-base font-semibold text-[#2b2b2b] group-hover:text-[#c40016]">
          {property.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="line-clamp-1">{property.address}</span>
        </p>

        {(property.bedrooms !== null || property.bathrooms !== null || property.area) && (
          <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
            {property.bedrooms !== null && (
              <span className="flex items-center gap-1">
                <BedDouble className="h-3.5 w-3.5" /> {property.bedrooms}
              </span>
            )}
            {property.bathrooms !== null && (
              <span className="flex items-center gap-1">
                <Bath className="h-3.5 w-3.5" /> {property.bathrooms}
              </span>
            )}
            {property.area && (
              <span className="flex items-center gap-1">
                <Maximize2 className="h-3.5 w-3.5" /> {property.area}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
