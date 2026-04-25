import type { Metadata } from "next"
import Link from "next/link"
import { getPosts } from "@/lib/wordpress"
import { siteConfig } from "@/lib/site-config"
import {
  generateCollectionPageSchema,
  getBreadcrumbSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { BlogHero } from "@/components/blog/blog-hero"
import { BlogCtaBanner } from "@/components/blog/blog-cta-banner"
import { BlogArticleCard } from "@/components/blog/blog-article-card"
import { Pagination } from "@/components/blog/pagination"
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs"

const POSTS_PER_PAGE = 16

const blogDescription =
  "Dicas de vocabulário, inglês corporativo, conversação e preparação para o mercado global. Conteúdo criado por professores especializados da IZ English."

export const metadata: Metadata = {
  title: {
    absolute: "Blog de Inglês para Negócios e Profissionais | IZ English School",
  },
  description: blogDescription,
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: "Blog de Inglês para Negócios e Profissionais | IZ English School",
    description: blogDescription,
    url: `${siteConfig.url}/blog`,
    type: "website",
  },
}

interface BlogPageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams
  const currentPage = Number(params.page) || 1

  const { posts, pageInfo } = await getPosts(POSTS_PER_PAGE)

  // Estimate total pages (WPGraphQL cursor pagination)
  const totalPages = pageInfo.hasNextPage ? currentPage + 1 : currentPage

  return (
    <>
      <JsonLd
        schema={generateCollectionPageSchema(
          "Blog",
          `Artigos e novidades do ${siteConfig.name}`,
          `${siteConfig.url}/blog`
        )}
      />
      <JsonLd
        schema={getBreadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
        ])}
      />

      <PageBreadcrumbs
        variant="white"
        items={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      <BlogHero />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <BlogCtaBanner />
        </div>
      </section>

      <section className="overflow-x-hidden bg-white pb-16 sm:pb-20">
        <div className="mx-auto w-full min-w-0 max-w-[1100px] px-4 sm:px-6">
          {posts.length > 0 ? (
            <div className="mt-12 flex flex-col gap-0 lg:ml-[102px] lg:max-w-[852px]">
              {Array.from({
                length: Math.ceil(posts.length / 2),
              }).map((_, rowIndex) => {
                const leftPost = posts[rowIndex * 2]
                const rightPost = posts[rowIndex * 2 + 1]
                return (
                  <div
                    key={rowIndex}
                    className="grid grid-cols-1 border-b border-[#D6DD85] last:border-b-0 lg:grid-cols-[1fr_1px_1fr] lg:gap-0 lg:items-stretch"
                  >
                    <div className="flex min-w-0 lg:pr-8">
                      {leftPost ? (
                        <div className="w-full min-w-0">
                          <BlogArticleCard
                            post={leftPost}
                            hideBorder
                            hasLineAbove={rowIndex > 0}
                          />
                        </div>
                      ) : (
                        <div className="min-h-[120px]" />
                      )}
                    </div>
                    <div className="hidden lg:flex lg:items-center lg:justify-center lg:py-4">
                      <div
                        className="h-14 w-px shrink-0 bg-[#D6DD85]"
                        aria-hidden
                      />
                    </div>
                    <div className="flex min-w-0 lg:pl-8">
                      {rightPost ? (
                        <div className="w-full min-w-0">
                          <BlogArticleCard
                            post={rightPost}
                            hideBorder
                            hasLineAbove={rowIndex > 0}
                          />
                        </div>
                      ) : (
                        <div className="min-h-[120px]" />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-[#1F1035]/70">
                {
                  "Em breve, novos artigos sobre inglês profissional. Volte em breve!"
                }
              </p>
              <Link
                href="/"
                className="mt-4 inline-block text-[#5A4797] underline underline-offset-2 hover:text-[#4a3d7d]"
              >
                {"Voltar ao início"}
              </Link>
            </div>
          )}

          {posts.length > 0 ? (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath="/blog"
            />
          ) : null}
        </div>
      </section>
    </>
  )
}
