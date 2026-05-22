import { Link } from 'react-router-dom'
import { MusicCard } from './MusicCard'
import { usePlayerStore } from '../../store/usePlayerStore'

export const CollectionRail = ({ title, subtitle, showMoreTo, tracks = [], tag = 'Hindi' }) => {
  const { playTrack, setQueue } = usePlayerStore()

  const handlePlay = (track, index) => {
    setQueue(tracks, index)
    playTrack(track, tracks)
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">{title}</h2>
          {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
        </div>
        {showMoreTo && (
          <Link to={showMoreTo} className="text-sm font-medium text-slate-200 transition hover:text-accent">
            Show more
          </Link>
        )}
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {tracks.map((track, index) => (
          <div key={track.id} className="w-52 shrink-0 sm:w-56">
            <MusicCard title={track.title} subtitle={track.artistName} image={track.image} onClick={() => handlePlay(track, index)} tag={tag} />
          </div>
        ))}
      </div>
    </section>
  )
}
