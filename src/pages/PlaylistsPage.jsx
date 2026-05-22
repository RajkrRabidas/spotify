import { useMemo, useState } from 'react'
import { TrackList } from '../components/music/TrackList'
import { usePlayerStore } from '../store/usePlayerStore'

const PlaylistsPage = () => {
  const { playlists, createPlaylist } = usePlayerStore()
  const [name, setName] = useState('')
  const [selected, setSelected] = useState(playlists[0]?.id)

  const activePlaylist = useMemo(() => playlists.find((item) => item.id === selected) || playlists[0], [playlists, selected])

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Playlists</h1>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim()) return
          createPlaylist(name.trim())
          setName('')
        }}
      >
        <input value={name} onChange={(e) => setName(e.target.value)} className="flex-1 rounded-lg border border-borderSoft bg-panel px-3 py-2 text-sm" placeholder="Create new playlist" />
        <button type="submit" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black">Create</button>
      </form>
      <div className="flex flex-wrap gap-2">
        {playlists.map((playlist) => (
          <button
            key={playlist.id}
            type="button"
            onClick={() => setSelected(playlist.id)}
            className={`rounded-full px-3 py-1 text-sm ${activePlaylist?.id === playlist.id ? 'bg-accent text-black' : 'bg-panelSoft text-slate-300'}`}
          >
            {playlist.name}
          </button>
        ))}
      </div>
      {activePlaylist ? <TrackList tracks={activePlaylist.tracks} /> : <p className="text-sm text-slate-400">No playlist selected.</p>}
    </section>
  )
}

export default PlaylistsPage
