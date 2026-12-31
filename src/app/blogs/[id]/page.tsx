import { MOCK_BLOGS } from '@/lib/mockData';
import { BlogDetailClient } from '@/components/BlogDetailClient';

export const instant = false;

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = MOCK_BLOGS.find((b) => b.id === Number(id)) || null;
  return <BlogDetailClient blog={blog} />;
}
