export interface ContentFields {
  heroTitle?: string | null;
  heroSubtitle?: string | null;
  ctaLabel?: string | null;
  ctaUrl?: string | null;
}

export interface MediaItem {
  sourceUrl: string;
  altText?: string | null;
  mediaDetails?: {
    width?: number | null;
    height?: number | null;
  } | null;
}

export interface PostNode {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content?: string;
  featuredImage?: { node: MediaItem } | null;
}

export interface PageNode {
  id: string;
  title: string;
  slug: string;
  content: string;
  contentFields?: ContentFields | null;
  featuredImage?: { node: MediaItem } | null;
}

export interface GraphQLHealth {
  ok: boolean;
  message: string;
}
