// =============================================================================
// WPGraphQL Queries
// =============================================================================

export const POST_FIELDS = `
  fragment PostFields on Post {
    id
    title
    slug
    date
    modified
    excerpt
    featuredImage {
      node {
        sourceUrl
        altText
        mediaDetails {
          width
          height
        }
      }
    }
    author {
      node {
        name
        slug
        avatar {
          url
        }
      }
    }
    categories {
      edges {
        node {
          name
          slug
        }
      }
    }
  }
`

export const GET_POSTS = `
  ${POST_FIELDS}
  query GetPosts($first: Int = 10, $after: String) {
    posts(first: $first, after: $after, where: { status: PUBLISH }) {
      edges {
        node {
          ...PostFields
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`

export const GET_POST_BY_SLUG = `
  ${POST_FIELDS}
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      ...PostFields
      content
    }
  }
`

export const GET_ALL_POST_SLUGS = `
  query GetAllPostSlugs($first: Int = 100) {
    posts(first: $first, where: { status: PUBLISH }) {
      edges {
        node {
          slug
          modified
        }
      }
    }
  }
`

export const GET_PAGES = `
  query GetPages($first: Int = 100) {
    pages(first: $first, where: { status: PUBLISH }) {
      edges {
        node {
          id
          title
          slug
          date
          modified
          featuredImage {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
        }
      }
    }
  }
`

export const GET_PAGE_BY_SLUG = `
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      title
      slug
      date
      modified
      content
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
    }
  }
`

export const GET_ALL_PAGE_SLUGS = `
  query GetAllPageSlugs($first: Int = 100) {
    pages(first: $first, where: { status: PUBLISH }) {
      edges {
        node {
          slug
          modified
        }
      }
    }
  }
`
