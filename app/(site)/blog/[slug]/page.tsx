import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { getPostBySlug, getAllPostSlugs } from "@/lib/wordpress"
import { siteConfig } from "@/lib/site-config"
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  stripHtml,
  truncateText,
  formatDate,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { PostContent } from "@/components/blog/post-content"
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: "Post nao encontrado",
    }
  }

  const description = truncateText(post.excerpt, 160)
  const ogImage = post.featuredImage?.node.sourceUrl || siteConfig.ogImage

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      url: `${siteConfig.url}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      authors: [post.author.node.name],
      images: [
        {
          url: ogImage,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [ogImage],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const categories = post.categories.edges.map((edge) => edge.node)

  return (
    <>
      <JsonLd schema={generateArticleSchema(post)} />
      <JsonLd
        schema={generateBreadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
          { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
        ])}
      />

      <PageBreadcrumbs
        variant="white"
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Voltar para o blog
        </Link>

        <header className="mb-10">
          {categories.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat.slug}
                  className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {cat.name}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>

          <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
            <address className="not-italic font-medium text-foreground">
              {post.author.node.name}
            </address>
            <span aria-hidden="true">{"/"}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.modified !== post.date && (
              <>
                <span aria-hidden="true">{"/"}</span>
                <span>
                  {"Atualizado em "}
                  <time dateTime={post.modified}>
                    {formatDate(post.modified)}
                  </time>
                </span>
              </>
            )}
          </div>
        </header>

        {post.featuredImage && (
          <figure className="mb-10 overflow-hidden rounded-lg">
            <Image
              src={post.featuredImage.node.sourceUrl}
              alt={post.featuredImage.node.altText || post.title}
              width={post.featuredImage.node.mediaDetails.width}
              height={post.featuredImage.node.mediaDetails.height}
              className="w-full object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </figure>
        )}

        <PostContent content={post.content} />
      </article>
    </>
  )
}
