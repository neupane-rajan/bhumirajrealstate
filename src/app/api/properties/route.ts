import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { isAdminAuthenticated } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search')?.trim();
  const featured = searchParams.get('featured');
  const includeUnpublished = searchParams.get('all') === 'true';

  const isAdmin = includeUnpublished ? await isAdminAuthenticated() : false;

  const where: Record<string, unknown> = {};
  if (!isAdmin) {
    where.isPublished = true;
  }
  if (featured === 'true') {
    where.isFeatured = true;
  }
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  try {
    const properties = await prisma.properties.findMany({
      where,
      include: { images: true, category: true, status: true, plots: { orderBy: { id: 'asc' } } },
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ properties });
  } catch (err) {
    console.error('Get properties error:', err);
    return NextResponse.json(
      { error: 'Database error while fetching properties.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      title,
      description,
      address,
      price,
      bedrooms,
      bathrooms,
      area,
      images,
      isFeatured,
      isPublished,
      categoryId,
      statusId,
      plots,
      plotLayout,
    } = body;

    if (!title || !address) {
      return NextResponse.json(
        { error: 'Title and address are required.' },
        { status: 400 }
      );
    }

    const parsedPrice =
      price !== undefined && price !== null && String(price).trim() !== ''
        ? Number(price)
        : null;

    // Fallback to first category and status (or auto-create defaults if empty)
    let resolvedCategoryId = categoryId ? Number(categoryId) : undefined;
    if (!resolvedCategoryId) {
      let firstCat = await prisma.category.findFirst();
      if (!firstCat) {
        firstCat = await prisma.category.create({
          data: { name: 'House', isPlotProject: false },
        });
      }
      resolvedCategoryId = firstCat.id;
    }

    let resolvedStatusId = statusId ? Number(statusId) : undefined;
    if (!resolvedStatusId) {
      let firstStatus = await prisma.property_status.findFirst();
      if (!firstStatus) {
        firstStatus = await prisma.property_status.create({
          data: { name: 'For Sale' },
        });
      }
      resolvedStatusId = firstStatus.id;
    }

    const imageRecords = Array.isArray(images)
      ? images.map((img: string | { image_url?: string; url?: string; publicId?: string }) =>
          typeof img === 'string'
            ? { image_url: img, publicId: img }
            : { image_url: img.image_url || img.url || '', publicId: img.publicId || img.image_url || img.url || '' }
        )
      : [];

    const property = await prisma.properties.create({
      data: {
        title: String(title).trim(),
        description: description ? String(description).trim() : '',
        address: String(address).trim(),
        price: parsedPrice,
        bedrooms: bedrooms ? Number(bedrooms) : null,
        bathrooms: bathrooms ? Number(bathrooms) : null,
        area: area ? String(area).trim() : null,
        isFeatured: Boolean(isFeatured),
        isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
        categoryId: resolvedCategoryId,
        statusId: resolvedStatusId,
        ...(imageRecords.length > 0
          ? { images: { create: imageRecords } }
          : {}),
      },
      include: { images: true, category: true, status: true, plots: true },
    });

    if (Array.isArray(plots) && plots.length > 0) {
      const idMap = new Map<number, number>();
      for (const p of plots) {
        const created = await prisma.plot.create({
          data: {
            propertyId: property.id,
            plotNumber: String(p.plotNumber).trim(),
            area: p.area !== null && p.area !== undefined && String(p.area) !== '' ? Number(p.area) : null,
            areaUnit: p.areaUnit || 'Dhur',
            price: p.price !== null && p.price !== undefined && String(p.price) !== '' ? Number(p.price) : null,
            status: p.status === 'RESERVED' || p.status === 'SOLD' ? p.status : 'AVAILABLE',
          },
        });
        idMap.set(Number(p.id), created.id);
      }
      if (Array.isArray(plotLayout)) {
        const remapped = plotLayout.map((row: { type: string; plotIds?: number[]; labelEn?: string; labelNe?: string }) =>
          row.type === 'plots'
            ? {
                type: 'plots',
                plotIds: (row.plotIds || [])
                  .map((tid) => idMap.get(Number(tid)))
                  .filter((id): id is number => id !== undefined),
              }
            : row
        );
        await prisma.properties.update({
          where: { id: property.id },
          data: { plotLayout: remapped },
        });
      }
    }

    revalidateTag('properties', 'max');
    return NextResponse.json({ property }, { status: 201 });
  } catch (err) {
    console.error('Create property error:', err);
    return NextResponse.json(
      { error: 'Failed to create property.' },
      { status: 500 }
    );
  }
}
