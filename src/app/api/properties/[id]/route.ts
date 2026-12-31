import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { isAdminAuthenticated } from '@/lib/auth';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const numId = Number(id);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const property = await prisma.properties.findUnique({
    where: { id: numId },
    include: {
      images: true,
      category: true,
      status: true,
      property_amenities: { include: { amenity: true } },
    },
  });

  if (!property) {
    return NextResponse.json({ error: 'Property not found' }, { status: 404 });
  }

  if (!property.isPublished && !(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Property not found' }, { status: 404 });
  }

  return NextResponse.json({ property });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  try {
    const body = await req.json();
    const data: Record<string, unknown> = {};

    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.description !== undefined)
      data.description = String(body.description).trim();
    if (body.address !== undefined) data.address = String(body.address).trim();
    if (body.price !== undefined) {
      data.price =
        body.price !== null && String(body.price).trim() !== ''
          ? Number(body.price)
          : null;
    }
    if (body.bedrooms !== undefined)
      data.bedrooms = body.bedrooms ? Number(body.bedrooms) : null;
    if (body.bathrooms !== undefined)
      data.bathrooms = body.bathrooms ? Number(body.bathrooms) : null;
    if (body.area !== undefined)
      data.area = body.area ? String(body.area).trim() : null;
    if (body.isFeatured !== undefined)
      data.isFeatured = Boolean(body.isFeatured);
    if (body.isPublished !== undefined)
      data.isPublished = Boolean(body.isPublished);
    if (body.categoryId !== undefined && body.categoryId)
      data.categoryId = Number(body.categoryId);

    if (Array.isArray(body.images)) {
      const imageRecords = body.images
        .map((img: string | { image_url?: string; url?: string; publicId?: string }) =>
          typeof img === 'string'
            ? { image_url: img, publicId: img }
            : {
                image_url: img.image_url || img.url || '',
                publicId: img.publicId || img.image_url || img.url || '',
              }
        )
        .filter((img: { image_url: string }) => Boolean(img.image_url));

      data.images = {
        deleteMany: {},
        ...(imageRecords.length > 0 ? { create: imageRecords } : {}),
      };
    }

    const property = await prisma.properties.update({
      where: { id: numId },
      data,
      include: { images: true, category: true, status: true },
    });

    if (Array.isArray(body.plots)) {
      await prisma.plot.deleteMany({ where: { propertyId: numId } });
      const idMap = new Map<number, number>();
      for (const p of body.plots) {
        const created = await prisma.plot.create({
          data: {
            propertyId: numId,
            plotNumber: String(p.plotNumber).trim(),
            area: p.area !== null && p.area !== undefined && String(p.area) !== '' ? Number(p.area) : null,
            areaUnit: p.areaUnit || 'Dhur',
            price: p.price !== null && p.price !== undefined && String(p.price) !== '' ? Number(p.price) : null,
            status: p.status === 'RESERVED' || p.status === 'SOLD' ? p.status : 'AVAILABLE',
          },
        });
        idMap.set(Number(p.id), created.id);
      }
      if (Array.isArray(body.plotLayout)) {
        const remapped = body.plotLayout.map((row: { type: string; plotIds?: number[]; labelEn?: string; labelNe?: string }) =>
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
          where: { id: numId },
          data: { plotLayout: remapped },
        });
      } else {
        await prisma.properties.update({
          where: { id: numId },
          data: { plotLayout: [] },
        });
      }
    }

    revalidateTag('properties', 'max');
    return NextResponse.json({ property });
  } catch {
    return NextResponse.json(
      { error: 'Failed to update property.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  try {
    await prisma.properties.delete({ where: { id: numId } });
    revalidateTag('properties', 'max');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Failed to delete property.' },
      { status: 500 }
    );
  }
}
