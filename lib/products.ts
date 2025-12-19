export interface Product {
  id: string
  server_id: string
  name: string
  description: string
  price_in_cents: number
  product_type: string
  game_command: string | null
  image_url: string | null
  metadata: Record<string, unknown> | null
}

// This will be fetched from Supabase, but we define the interface here
export async function getProductFromDatabase(productId: string): Promise<Product | null> {
  const { createClient } = await import("@/lib/supabase/server")
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("shop_products")
    .select("*")
    .eq("id", productId)
    .eq("is_active", true)
    .single()

  if (error || !data) return null

  return data as Product
}
