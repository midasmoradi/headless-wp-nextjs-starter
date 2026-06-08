import { fetchGraphQL } from '@/lib/graphql/client';
import {
  GET_PAGE_BY_SLUG,
  GET_PAGE_SLUGS,
  GET_POST_BY_SLUG,
  GET_POST_SLUGS,
  GET_POSTS,
  HEALTH_CHECK,
} from '@/lib/graphql/queries';
import type { GraphQLHealth, PageNode, PostNode } from '@/lib/types';

export async function checkGraphQLHealth(): Promise<GraphQLHealth> {
  try {
    const data = await fetchGraphQL<{ generalSettings: { title: string } }>(HEALTH_CHECK);
    return { ok: true, message: data.generalSettings.title };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'GraphQL unavailable',
    };
  }
}

export async function getPosts(first = 12): Promise<PostNode[]> {
  const data = await fetchGraphQL<{ posts: { nodes: PostNode[] } }>(GET_POSTS, { first });
  return data.posts?.nodes ?? [];
}

export async function getPostBySlug(slug: string): Promise<PostNode | null> {
  const data = await fetchGraphQL<{ post: PostNode | null }>(GET_POST_BY_SLUG, { slug });
  return data.post ?? null;
}

export async function getPostSlugs(): Promise<string[]> {
  const data = await fetchGraphQL<{ posts: { nodes: Array<{ slug: string }> } }>(GET_POST_SLUGS);
  return data.posts?.nodes.map((n) => n.slug) ?? [];
}

export async function getPageBySlug(slug: string): Promise<PageNode | null> {
  const data = await fetchGraphQL<{ page: PageNode | null }>(GET_PAGE_BY_SLUG, { slug });
  return data.page ?? null;
}

export async function getPageSlugs(): Promise<string[]> {
  const data = await fetchGraphQL<{ pages: { nodes: Array<{ slug: string }> } }>(GET_PAGE_SLUGS);
  return data.pages?.nodes.map((n) => n.slug) ?? [];
}
