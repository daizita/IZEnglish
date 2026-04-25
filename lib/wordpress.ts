import type { WPPost, WPPage, PostsResponse, PageInfo } from "./types"
import {
  GET_POSTS,
  GET_POST_BY_SLUG,
  GET_ALL_POST_SLUGS,
  GET_PAGES,
  GET_PAGE_BY_SLUG,
  GET_ALL_PAGE_SLUGS,
} from "./queries"
import { mockPosts, mockPages } from "./mock-data"

// =============================================================================
// WordPress GraphQL Client
// =============================================================================

const WORDPRESS_GRAPHQL_URL = process.env.WORDPRESS_GRAPHQL_URL

function isWordPressConfigured(): boolean {
  return Boolean(WORDPRESS_GRAPHQL_URL)
}

async function fetchGraphQL<T>(
  query: string,
  variables: Record<string, unknown> = {},
  revalidate: number = 3600
): Promise<T> {
  if (!WORDPRESS_GRAPHQL_URL) {
    throw new Error("WORDPRESS_GRAPHQL_URL is not configured")
  }

  const response = await fetch(WORDPRESS_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  })

  if (!response.ok) {
    throw new Error(`WordPress GraphQL error: ${response.status} ${response.statusText}`)
  }

  const json = await response.json()

  if (json.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`)
  }

  return json.data
}

// =============================================================================
// Posts
// =============================================================================

export async function getPosts(
  first: number = 10,
  after?: string
): Promise<PostsResponse> {
  if (!isWordPressConfigured()) {
    const startIndex = after
      ? mockPosts.findIndex((p) => p.id === after) + 1
      : 0
    const sliced = mockPosts.slice(startIndex, startIndex + first)
    return {
      posts: sliced,
      pageInfo: {
        hasNextPage: startIndex + first < mockPosts.length,
        hasPreviousPage: startIndex > 0,
        startCursor: sliced[0]?.id ?? "",
        endCursor: sliced[sliced.length - 1]?.id ?? "",
      },
    }
  }

  const data = await fetchGraphQL<{
    posts: {
      edges: Array<{ node: WPPost }>
      pageInfo: PageInfo
    }
  }>(GET_POSTS, { first, after })

  return {
    posts: data.posts.edges.map((edge) => edge.node),
    pageInfo: data.posts.pageInfo,
  }
}

export async function getPostBySlug(slug: string): Promise<WPPost | null> {
  if (!isWordPressConfigured()) {
    return mockPosts.find((p) => p.slug === slug) || null
  }

  const data = await fetchGraphQL<{ post: WPPost | null }>(GET_POST_BY_SLUG, {
    slug,
  })

  return data.post
}

export async function getAllPostSlugs(): Promise<
  Array<{ slug: string; modified: string }>
> {
  if (!isWordPressConfigured()) {
    return mockPosts.map((p) => ({ slug: p.slug, modified: p.modified }))
  }

  const data = await fetchGraphQL<{
    posts: {
      edges: Array<{ node: { slug: string; modified: string } }>
    }
  }>(GET_ALL_POST_SLUGS)

  return data.posts.edges.map((edge) => edge.node)
}

// =============================================================================
// Pages
// =============================================================================

export async function getPages(): Promise<WPPage[]> {
  if (!isWordPressConfigured()) {
    return mockPages
  }

  const data = await fetchGraphQL<{
    pages: {
      edges: Array<{ node: WPPage }>
    }
  }>(GET_PAGES)

  return data.pages.edges.map((edge) => edge.node)
}

export async function getPageBySlug(slug: string): Promise<WPPage | null> {
  if (!isWordPressConfigured()) {
    return mockPages.find((p) => p.slug === slug) || null
  }

  const data = await fetchGraphQL<{ page: WPPage | null }>(GET_PAGE_BY_SLUG, {
    slug,
  })

  return data.page
}

export async function getAllPageSlugs(): Promise<
  Array<{ slug: string; modified: string }>
> {
  if (!isWordPressConfigured()) {
    return mockPages.map((p) => ({ slug: p.slug, modified: p.modified }))
  }

  const data = await fetchGraphQL<{
    pages: {
      edges: Array<{ node: { slug: string; modified: string } }>
    }
  }>(GET_ALL_PAGE_SLUGS)

  return data.pages.edges.map((edge) => edge.node)
}
