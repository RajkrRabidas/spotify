import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { TrackList } from '../components/music/TrackList'
import { jamendoApi } from '../services/jamendoApi'
import { imageOrFallback } from '../utils/format'

const ArtistPage = () => {
  const { artistId } = useParams()
  const [artist, setArtist] = useState(null)

  useEffect(() => {
    jamendoApi.getArtistById(artistId).then(setArtist)
  }, [artistId])

  if (!artist) return <p className="text-sm text-slate-400">Loading artist...</p>

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-4 rounded-xl border border-borderSoft bg-panel p-4">
        <img src={imageOrFallback(artist.image)} alt={artist.name} className="h-24 w-24 rounded-full object-cover" />
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">Artist</p>
          <h1 className="text-3xl font-bold">{artist.name}</h1>
          <p className="text-sm text-slate-400">Top tracks</p>
        </div>
      </div>
      <TrackList tracks={artist.tracks} />
    </section>
  )
}

export default ArtistPage
