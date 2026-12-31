import { getPublishedProperties } from '@/lib/data';
import { PropertiesClient } from '@/components/PropertiesClient';

export const instant = false;

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const params = await searchParams;
  const search = params.search?.trim() || '';
  const properties = await getPublishedProperties({ search });

  return <PropertiesClient properties={properties} initialSearch={search} />;
}
