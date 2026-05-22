import { useEffect, useRef } from 'react'
import { formatDuration, imageOrFallback } from '../../utils/format'
import { usePlayerStore } from '../../store/usePlayerStore'

export const PlayerBar = ({ mobile = false }) => {
  const audioRef = useRef(null)
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    muted,
    repeatMode,
    shuffle,
    setPlaying,
    setCurrentTime,
    setDuration,
    setVolume,
    togglePlay,
    toggleMute,
    toggleShuffle,
    cycleRepeatMode,
    playNext,
    playPrev,
    addToRecentlyPlayed,
  } = usePlayerStore()

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentTrack?.audio) return

    audio.src = currentTrack.audio
    audio.load()
    audio.currentTime = 0
    if (isPlaying) audio.play().catch(() => setPlaying(false))
  }, [currentTrack, isPlaying, setPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) audio.play().catch(() => setPlaying(false))
    else audio.pause()
  }, [isPlaying, setPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = muted ? 0 : volume
  }, [volume, muted])

  if (!currentTrack) return null

  return (
    <div className={`${mobile ? 'fixed bottom-0 left-0 right-0 z-50 border-t' : 'border-t'} border-borderSoft bg-panel/95 px-3 py-2 backdrop-blur`}>
      <audio
        ref={audioRef}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onError={() => setPlaying(false)}
        onEnded={() => {
          addToRecentlyPlayed(currentTrack)
          playNext()
        }}
      />
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <img src={imageOrFallback(currentTrack.image)} alt={currentTrack.title} className="h-10 w-10 rounded object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{currentTrack.title}</p>
          <p className="truncate text-xs text-slate-400">{currentTrack.artistName}</p>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={(e) => {
              const next = Number(e.target.value)
              setCurrentTime(next)
              if (audioRef.current) audioRef.current.currentTime = next
            }}
            className="range mt-1 w-full"
          />
        </div>
        <div className="flex items-center gap-2 text-xs">
          <button type="button" onClick={toggleShuffle} className={shuffle ? 'text-accent' : 'text-slate-400'}>Shf</button>
          <button type="button" onClick={playPrev}>Prev</button>
          <button type="button" onClick={togglePlay} className="rounded-full bg-accent px-3 py-1 font-semibold text-black">
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={playNext}>Next</button>
          <button type="button" onClick={cycleRepeatMode} className={repeatMode !== 'off' ? 'text-accent' : 'text-slate-400'}>
            {repeatMode}
          </button>
        </div>
        {!mobile && (
          <div className="hidden items-center gap-2 md:flex">
            <button type="button" onClick={toggleMute}>{muted ? 'Unmute' : 'Mute'}</button>
            <input type="range" min="0" max="1" step="0.01" value={muted ? 0 : volume} onChange={(e) => setVolume(Number(e.target.value))} className="range w-24" />
            <span className="text-xs text-slate-400">{formatDuration(currentTime)} / {formatDuration(duration)}</span>
          </div>
        )}
      </div>
    </div>
  )
}
