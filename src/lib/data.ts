import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { MOCK_PROPERTIES } from '@/lib/mockData';

const useMock = process.env.USE_MOCK_DATA === 'true';

const fetchAllPublishedProperties = unstable_cache(
  async () => {
    return prisma.properties.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        title: true,
        description: true,
        address: true,
        price: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
        isFeatured: true,
        createdAt: true,
        images: { select: { image_url: true } },
        category: { select: { name: true } },
        status: { select: { name: true } },
      },
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
    });
  },
  ['published-properties'],
  { revalidate: 60, tags: ['properties'] }
);

const fetchPublishedPropertyById = unstable_cache(
  async (id: number) => {
    const property = await prisma.properties.findUnique({
      where: { id },
      include: {
        images: { select: { image_url: true } },
        category: { select: { name: true } },
        status: { select: { name: true } },
        property_amenities: {
          include: { amenity: { select: { name: true } } },
        },
        plots: { orderBy: { id: 'asc' } },
      },
    });
    if (!property || !property.isPublished) return null;
    return property;
  },
  ['published-property-by-id'],
  { revalidate: 60, tags: ['properties'] }
);

export async function getPublishedProperties(options?: {
  search?: string;
  take?: number;
}) {
  let list;

  if (useMock) {
    list = MOCK_PROPERTIES.filter((p) => p.isPublished);
  } else {
    try {
      list = await fetchAllPublishedProperties();
    } catch {
      list = MOCK_PROPERTIES;
    }
  }

  if (options?.search) {
    const q = options.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  return options?.take ? list.slice(0, options.take) : list;
}

export async function getPublishedPropertyById(id: number) {
  if (useMock) {
    return MOCK_PROPERTIES.find((p) => p.id === id && p.isPublished) || null;
  }

  try {
    return await fetchPublishedPropertyById(id);
  } catch {
    return MOCK_PROPERTIES.find((p) => p.id === id && p.isPublished) || null;
  }
}
