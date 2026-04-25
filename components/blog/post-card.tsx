import Link from "next/link"
import Image from "next/image"
import type { WPPost } from "@/lib/types"
import { formatDate, stripHtml, truncateText } from "@/lib/seo"

interface PostCardProps {
  post: WPPost
}

export function PostCard({ post }: PostCardProps) {
  const excerpt = truncateText(post.excerpt, 150)
  const categories = post.categories.edges.map((edge) => edge.node)

  return (
    <article className="group flex flex-col gap-4">
      {post.featuredImage && (
        <Link
          href={`/blog/${post.slug}`}
          className="overflow-hidden rounded-lg"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={post.featuredImage.node.sourceUrl}
            alt={post.featuredImage.node.altText || post.title}
            width={post.featuredImage.node.mediaDetails.width}
            height={post.featuredImage.node.mediaDetails.height}
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
      )}

      <div className="flex flex-col gap-2">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat.slug}
                className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}

        <h2 className="text-balance text-xl font-semibold leading-tight text-foreground">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-primary/80"
          >
            {post.title}
          </Link>
        </h2>

        {excerpt && (
          <p className="text-base leading-relaxed text-muted-foreground">
            {excerpt}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <address className="not-italic">
            {post.author.node.name}
          </address>
          <span aria-hidden="true">{"/"}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
      </div>
    </article>
  )
}
