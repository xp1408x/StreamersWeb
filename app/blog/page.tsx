import { createClient } from "@/lib/supabase/server"
import { ArticleCard } from "@/components/article-card"
import { Badge } from "@/components/ui/badge"
import { BookOpen } from "lucide-react"

interface Article {
  id: string
  title: string
  slug: string
  excerpt: string | null
  cover_image: string | null
  author_name: string
  author_avatar: string | null
  category: string | null
  tags: string[] | null
  published_at: string | null
}

interface SearchParams {
  category?: string
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const supabase = await createClient()

  // Get all categories
  const { data: allArticles } = await supabase.from("articles").select("category").eq("published", true)

  const categories = Array.from(new Set(allArticles?.map((a) => a.category).filter(Boolean)))

  // Get articles (optionally filtered by category)
  let query = supabase.from("articles").select("*").eq("published", true)

  if (params.category) {
    query = query.eq("category", params.category)
  }

  const { data: articles } = await query.order("published_at", { ascending: false })

  const categoryLabels: Record<string, string> = {
    review: "Reviews",
    news: "Noticias",
    tutorial: "Tutoriales",
    opinion: "Opinión",
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Blog Streamears</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Noticias, reviews, tutoriales y opinión sobre el mundo de los videojuegos. Tu revista gaming de confianza.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          <Badge variant={!params.category ? "default" : "outline"} className="cursor-pointer" asChild>
            <a href="/blog">Todos</a>
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category}
              variant={params.category === category ? "default" : "outline"}
              className="cursor-pointer"
              asChild
            >
              <a href={`/blog?category=${category}`}>{categoryLabels[category as string] || category}</a>
            </Badge>
          ))}
        </div>

        {/* Featured Article (First Article) */}
        {articles && articles.length > 0 && !params.category && (
          <div className="mb-12">
            <ArticleCard article={articles[0] as Article} featured />
          </div>
        )}

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles?.slice(params.category ? 0 : 1).map((article: Article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {(!articles || articles.length === 0) && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No hay artículos disponibles</h3>
            <p className="text-muted-foreground">Vuelve pronto para leer nuevas publicaciones.</p>
          </div>
        )}
      </div>
    </div>
  )
}
