import { getPublishedProperties } from '@/lib/data';
import { HomeClient } from '@/components/HomeClient';

export const instant = false;

export default async function HomePage() {
  const featuredProperties = await getPublishedProperties({ take: 6 });
  return <HomeClient featuredProperties={featuredProperties} />;
}
