import { TrackList } from '../components/music/TrackList'
import { usePlayerStore } from '../store/usePlayerStore'

const LikedPage = () => {
  const likedSongs = usePlayerStore((state) => state.likedSongs)

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Liked Songs</h1>
      {likedSongs.length ? <TrackList tracks={likedSongs} /> : <p className="text-sm text-slate-400">No liked songs yet.</p>}
    </section>
  )
}

export default LikedPage
