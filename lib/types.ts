// =============================================================================
// WordPress Data Types
// =============================================================================

export interface WPFeaturedImage {
  node: {
    sourceUrl: string
    altText: string
    mediaDetails: {
      width: number
      height: number
    }
  }
}

export interface WPAuthor {
  node: {
    name: string
    slug: string
    avatar: {
      url: string
    }
  }
}

export interface WPCategory {
  node: {
    name: string
    slug: string
  }
}

export interface WPPost {
  id: string
  title: string
  slug: string
  date: string
  modified: string
  excerpt: string
  content: string
  featuredImage: WPFeaturedImage | null
  author: WPAuthor
  categories: {
    edges: Array<{ node: WPCategory["node"] }>
  }
}

export interface WPPage {
  id: string
  title: string
  slug: string
  date: string
  modified: string
  content: string
  featuredImage: WPFeaturedImage | null
}

export interface PageInfo {
  hasNextPage: boolean
  hasPreviousPage: boolean
  startCursor: string
  endCursor: string
}

export interface PostsResponse {
  posts: WPPost[]
  pageInfo: PageInfo
}

// =============================================================================
// SEO Types
// =============================================================================

export interface BreadcrumbItem {
  name: string
  url: string
}

export interface SiteConfig {
  name: string
  description: string
  url: string
  locale: string
  ogImage: string
  /** E.164 / internacional, ex.: +5551913314140 */
  telephone?: string
  email?: string
  sameAs?: string[]
  /** Caminho público da logo (ex.: /images/logo.png) */
  logoPath?: string
  gtmId?: string
}
