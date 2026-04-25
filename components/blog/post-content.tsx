interface PostContentProps {
  content: string
}

export function PostContent({ content }: PostContentProps) {
  return (
    <div
      className="prose prose-lg max-w-none text-foreground prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-primary prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-primary/80 prose-strong:text-foreground prose-ul:text-muted-foreground prose-ol:text-muted-foreground prose-li:marker:text-muted-foreground prose-blockquote:border-primary prose-blockquote:text-muted-foreground"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}
