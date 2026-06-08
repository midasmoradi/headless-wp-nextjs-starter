export const HEALTH_CHECK = `
  query HealthCheck {
    generalSettings {
      title
      description
    }
  }
`;

export const GET_POSTS = `
  query GetPosts($first: Int = 12) {
    posts(first: $first, where: { status: PUBLISH }) {
      nodes {
        id
        title
        slug
        date
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

export const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      title
      slug
      date
      excerpt
      content
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
    }
  }
`;

export const GET_POST_SLUGS = `
  query GetPostSlugs {
    posts(first: 100, where: { status: PUBLISH }) {
      nodes { slug }
    }
  }
`;

export const GET_PAGE_BY_SLUG = `
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      title
      slug
      content
      contentFields {
        heroTitle
        heroSubtitle
        ctaLabel
        ctaUrl
      }
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
    }
  }
`;

export const GET_PAGE_SLUGS = `
  query GetPageSlugs {
    pages(first: 50, where: { status: PUBLISH }) {
      nodes { slug }
    }
  }
`;
