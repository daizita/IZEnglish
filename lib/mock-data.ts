import type { WPPost, WPPage } from "./types"

// =============================================================================
// Mock posts — usados quando WORDPRESS_GRAPHQL_URL não está definido
// =============================================================================

const mockAuthor: WPPost["author"] = {
  node: {
    name: "Dani Contessa",
    slug: "dani-contessa",
    avatar: { url: "" },
  },
}

const emptyCategories: WPPost["categories"] = { edges: [] }

/** date/modified em ISO fixo: strings não parseáveis quebram sitemap e formatação de data. */
export const mockPosts: WPPost[] = [
  {
    id: "1",
    slug: "post-1",
    title: "TÍTULO ARTIGO BLOG",
    excerpt: "<p>PEQUENA DESCRIÇÃO DO ASSUNTO</p>",
    date: "2000-01-01T00:00:00",
    modified: "2000-01-01T00:00:00",
    content: "<p>Conteúdo de exemplo para desenvolvimento local.</p>",
    featuredImage: null,
    author: mockAuthor,
    categories: emptyCategories,
  },
  {
    id: "2",
    slug: "post-2",
    title: "TÍTULO ARTIGO BLOG",
    excerpt: "<p>PEQUENA DESCRIÇÃO DO ASSUNTO</p>",
    date: "2000-01-01T00:00:00",
    modified: "2000-01-01T00:00:00",
    content: "<p>Conteúdo de exemplo para desenvolvimento local.</p>",
    featuredImage: null,
    author: mockAuthor,
    categories: emptyCategories,
  },
  {
    id: "3",
    slug: "post-3",
    title: "TÍTULO ARTIGO BLOG",
    excerpt: "<p>PEQUENA DESCRIÇÃO DO ASSUNTO</p>",
    date: "2000-01-01T00:00:00",
    modified: "2000-01-01T00:00:00",
    content: "<p>Conteúdo de exemplo para desenvolvimento local.</p>",
    featuredImage: null,
    author: mockAuthor,
    categories: emptyCategories,
  },
  {
    id: "4",
    slug: "post-4",
    title: "TÍTULO ARTIGO BLOG",
    excerpt: "<p>PEQUENA DESCRIÇÃO DO ASSUNTO</p>",
    date: "2000-01-01T00:00:00",
    modified: "2000-01-01T00:00:00",
    content: "<p>Conteúdo de exemplo para desenvolvimento local.</p>",
    featuredImage: null,
    author: mockAuthor,
    categories: emptyCategories,
  },
  {
    id: "5",
    slug: "post-5",
    title: "TÍTULO ARTIGO BLOG",
    excerpt: "<p>PEQUENA DESCRIÇÃO DO ASSUNTO</p>",
    date: "2000-01-01T00:00:00",
    modified: "2000-01-01T00:00:00",
    content: "<p>Conteúdo de exemplo para desenvolvimento local.</p>",
    featuredImage: null,
    author: mockAuthor,
    categories: emptyCategories,
  },
  {
    id: "6",
    slug: "post-6",
    title: "TÍTULO ARTIGO BLOG",
    excerpt: "<p>PEQUENA DESCRIÇÃO DO ASSUNTO</p>",
    date: "2000-01-01T00:00:00",
    modified: "2000-01-01T00:00:00",
    content: "<p>Conteúdo de exemplo para desenvolvimento local.</p>",
    featuredImage: null,
    author: mockAuthor,
    categories: emptyCategories,
  },
]

// =============================================================================
// Mock pages for development without WordPress (rotas catch-all).
// =============================================================================

export const mockPages: WPPage[] = [
  {
    id: "page-1",
    title: "Sobre",
    slug: "sobre",
    date: "2026-01-01T00:00:00",
    modified: "2026-02-01T00:00:00",
    content:
      "<h2>Sobre nos</h2><p>Esta e uma pagina de exemplo que sera substituida pelo conteudo real do WordPress quando a integracao estiver configurada.</p>",
    featuredImage: null,
  },
  {
    id: "page-2",
    title: "Servicos",
    slug: "servicos",
    date: "2026-01-01T00:00:00",
    modified: "2026-02-01T00:00:00",
    content:
      "<h2>Nossos servicos</h2><p>Pagina de servicos de exemplo. O conteudo real vira do WordPress.</p>",
    featuredImage: null,
  },
  {
    id: "page-3",
    title: "Contato",
    slug: "contato",
    date: "2026-01-01T00:00:00",
    modified: "2026-02-01T00:00:00",
    content:
      "<h2>Entre em contato</h2><p>Pagina de contato de exemplo. Formularios e conteudo real serao configurados com o WordPress.</p>",
    featuredImage: null,
  },
]
