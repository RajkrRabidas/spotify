import { formatDuration, imageOrFallback } from '../../utils/format'
import { usePlayerStore } from '../../store/usePlayerStore'

export const TrackList = ({ tracks = [] }) => {
  const { playTrack, setQueue, queue, toggleLikeSong, likedSongs } = usePlayerStore()

  const playFromList = (track, index) => {
    setQueue(tracks, index)
    playTrack(track, tracks)
  }

  return (
    <div className="overflow-hidden rounded-xl border border-borderSoft bg-panel">
      {tracks.map((track, index) => {
        const liked = likedSongs.some((item) => item.id === track.id)
        return (
          <div key={track.id} className="flex items-center gap-3 border-b border-borderSoft/60 p-3 last:border-b-0 hover:bg-panelSoft">
            <button type="button" onClick={() => playFromList(track, index)} className="text-sm text-slate-300 hover:text-accent">
              {queue[index]?.id === track.id ? 'Now' : String(index + 1).padStart(2, '0')}
            </button>
            <img src={imageOrFallback(track.image)} alt={track.title} loading="lazy" className="h-12 w-12 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{track.title}</p>
              <p className="truncate text-xs text-slate-400">{track.artistName}</p>
            </div>
            <span className="text-xs text-slate-400">{formatDuration(track.duration)}</span>
            <button type="button" onClick={() => toggleLikeSong(track)} className={`text-sm ${liked ? 'text-accent' : 'text-slate-500'}`}>
              ?
            </button>
          </div>
        )
      })}
    </div>
  )
}
