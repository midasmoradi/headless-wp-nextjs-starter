import { notFound } from 'next/navigation';
import { getPostBySlug, getPostSlugs } from '@/lib/services/content';

export const revalidate = 60;

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  try {
    const slugs = await getPostSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props) {
  try {
    const post = await getPostBySlug(params.slug);
    return post ? { title: post.title, description: post.excerpt.replace(/<[^>]*>/g, '') } : {};
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: Props) {
  let post = null;

  try {
    post = await getPostBySlug(params.slug);
  } catch {
    post = null;
  }

  if (!post) notFound();

  return (
    <article className="container article">
      <h1>{post.title}</h1>
      <p className="article__meta">{new Date(post.date).toLocaleDateString()}</p>
      <div dangerouslySetInnerHTML={{ __html: post.content ?? '' }} />
    </article>
  );
}
