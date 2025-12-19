import { createClient } from "@/lib/supabase/server"
import { StreamerCard } from "@/components/streamer-card"

interface Streamer {
  id: string
  name: string
  slug: string
  description: string | null
  avatar_url: string | null
  banner_url: string | null
  stream_schedule: Record<string, string> | null
  social_links: Record<string, string> | null
  donation_link: string | null
}

export default async function StreamersPage() {
  const supabase = await createClient()
  const { data: streamers } = await supabase.from("streamers").select("*").order("name")

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Nuestros Streamers</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Conoce a los creadores de contenido que forman parte de la familia Streamears. Apoya sus streams y únete a
            sus comunidades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streamers?.map((streamer: Streamer) => (
            <StreamerCard key={streamer.id} streamer={streamer} />
          ))}
        </div>
      </div>
    </div>
  )
}
