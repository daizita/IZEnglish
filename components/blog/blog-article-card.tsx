import Link from "next/link"
import type { WPPost } from "@/lib/types"
import { truncateText } from "@/lib/seo"

interface BlogArticleCardProps {
  post: WPPost
  /** When true, hides the bottom border (used in row-based grid) */
  hideBorder?: boolean
  /** When true, adds 20px top spacing (between horizontal line and title) */
  hasLineAbove?: boolean
}

function formatShortDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export function BlogArticleCard({
  post,
  hideBorder = false,
  hasLineAbove = false,
}: BlogArticleCardProps) {
  const plainExcerpt = truncateText(post.excerpt, 80)

  const title = post.title.toUpperCase()
  const description = plainExcerpt.toUpperCase()
  const date = formatShortDate(post.date)

  const content = (
    <div className="w-full text-left">
      <div>
        <h2 className="font-sans-extrabold text-[25px] font-bold uppercase leading-tight text-[#1F1035]">
          {title}
        </h2>
        <p className="mt-1 text-[20px] uppercase leading-relaxed text-[#1F1035]">
          {description}
        </p>
      </div>
      <div className="mt-3 border-t border-[#9ca3af] pt-3">
        <div className="flex items-center justify-between text-[16px] font-medium uppercase tracking-wide text-[#1F1035]">
          <span>{date}</span>
          <span>LIKES</span>
        </div>
      </div>
    </div>
  )

  return (
    <article
      className={`pb-6 ${hasLineAbove ? "pt-[20px]" : "pt-6"} ${hideBorder ? "" : "border-b border-[#D6DD85] last:border-b-0"}`}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="block transition-opacity hover:opacity-80"
      >
        {content}
      </Link>
    </article>
  )
}
