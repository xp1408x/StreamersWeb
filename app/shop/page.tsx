import { createClient } from "@/lib/supabase/server"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, AlertCircle } from "lucide-react"

interface Product {
  id: string
  server_id: string
  name: string
  description: string
  price_in_cents: number
  product_type: string
  image_url: string | null
  metadata: Record<string, unknown> | null
}

interface Server {
  id: string
  name: string
  game_type: string
}

interface SearchParams {
  server?: string
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const supabase = await createClient()

  // Get all servers
  const { data: servers } = await supabase.from("game_servers").select("id, name, game_type").order("name")

  // Get products (optionally filtered by server)
  let query = supabase.from("shop_products").select("*, game_servers(name, game_type)").eq("is_active", true)

  if (params.server) {
    query = query.eq("server_id", params.server)
  }

  const { data: products } = await query.order("price_in_cents")

  // Group products by server
  const productsByServer = products?.reduce(
    (acc, product) => {
      const serverId = product.server_id
      if (!acc[serverId]) {
        acc[serverId] = []
      }
      acc[serverId].push(product)
      return acc
    },
    {} as Record<string, typeof products>,
  )

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ShoppingBag className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Tienda Streamears</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Mejora tu experiencia en nuestros servidores. Todos los items se entregan automáticamente en el juego tras
            la compra.
          </p>
        </div>

        {/* Info Alert */}
        <Card className="mb-8 bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold mb-1">Entrega Automática</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Tras completar tu compra, los items aparecerán automáticamente en tu inventario dentro del servidor.
                  Asegúrate de proporcionar tu nombre de usuario correcto en Minecraft.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Server Filter Pills */}
        {servers && servers.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <Badge variant={!params.server ? "default" : "outline"} className="cursor-pointer" asChild>
              <a href="/shop">Todos</a>
            </Badge>
            {servers.map((server: Server) => (
              <Badge
                key={server.id}
                variant={params.server === server.id ? "default" : "outline"}
                className="cursor-pointer"
                asChild
              >
                <a href={`/shop?server=${server.id}`}>{server.name}</a>
              </Badge>
            ))}
          </div>
        )}

        {/* Products by Server */}
        {productsByServer &&
          Object.entries(productsByServer).map(([serverId, serverProducts]) => {
            const server = servers?.find((s: Server) => s.id === serverId)
            if (!server) return null

            return (
              <div key={serverId} className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-2xl font-bold">{server.name}</h2>
                  <Badge variant="secondary" className="uppercase text-xs">
                    {server.game_type}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {serverProducts.map((product: Product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )
          })}

        {(!products || products.length === 0) && (
          <Card>
            <CardContent className="py-12 text-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No hay productos disponibles</h3>
              <p className="text-muted-foreground">Vuelve pronto para ver nuevos items en la tienda.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
