import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEFAULT_CATEGORIES = [
  { name: 'Plot Project / Plotting', isPlotProject: true },
  { name: 'Single Land', isPlotProject: false },
  { name: 'House', isPlotProject: false },
  { name: 'Commercial', isPlotProject: false },
  { name: 'Apartment', isPlotProject: false },
];

export async function GET() {
  try {
    let categories = await prisma.category.findMany({
      orderBy: { id: 'asc' },
    });

    // Ensure every default category exists (including Plot Project / Plotting)
    const missing = DEFAULT_CATEGORIES.filter(
      (def) =>
        !categories.some((c) => {
          if (def.isPlotProject) return c.isPlotProject;
          return c.name.toLowerCase() === def.name.toLowerCase();
        })
    );

    if (missing.length > 0) {
      await prisma.category.createMany({ data: missing });
      categories = await prisma.category.findMany({
        orderBy: { id: 'asc' },
      });
    }

    return NextResponse.json({ categories });
  } catch (err) {
    console.error('Get categories error:', err);
    return NextResponse.json(
      { error: 'Failed to load categories.' },
      { status: 500 }
    );
  }
}
