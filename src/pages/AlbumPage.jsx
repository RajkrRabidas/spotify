import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { TrackList } from '../components/music/TrackList'
import { jamendoApi } from '../services/jamendoApi'
import { imageOrFallback } from '../utils/format'

const AlbumPage = () => {
  const { albumId } = useParams()
  const [album, setAlbum] = useState(null)

  useEffect(() => {
    jamendoApi.getAlbumById(albumId).then(setAlbum)
  }, [albumId])

  if (!album) return <p className="text-sm text-slate-400">Loading album...</p>

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-borderSoft bg-panel p-4 sm:flex-row">
        <img src={imageOrFallback(album.image)} alt={album.name} className="h-40 w-40 rounded-xl object-cover" />
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">Album</p>
          <h1 className="text-3xl font-bold">{album.name}</h1>
          <p className="text-sm text-slate-400">{album.artistName}</p>
        </div>
      </div>
      <TrackList tracks={album.tracks} />
    </section>
  )
}

export default AlbumPage
