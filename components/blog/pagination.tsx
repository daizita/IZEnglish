import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath: string
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const hasPrevious = currentPage > 1
  const hasNext = currentPage < totalPages

  return (
    <nav aria-label="Paginacao do blog" className="flex items-center justify-center gap-4 py-8">
      {hasPrevious ? (
        <Button variant="outline" size="sm" asChild>
          <Link
            href={
              currentPage === 2
                ? basePath
                : `${basePath}?page=${currentPage - 1}`
            }
            rel="prev"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            <span>Anterior</span>
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          <ChevronLeft className="mr-1 h-4 w-4" />
          <span>Anterior</span>
        </Button>
      )}

      <span className="text-base text-muted-foreground" aria-current="page">
        {`Pagina ${currentPage} de ${totalPages}`}
      </span>

      {hasNext ? (
        <Button variant="outline" size="sm" asChild>
          <Link
            href={`${basePath}?page=${currentPage + 1}`}
            rel="next"
          >
            <span>Proxima</span>
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          <span>Proxima</span>
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      )}
    </nav>
  )
}
