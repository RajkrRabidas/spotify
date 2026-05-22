import { useEffect, useMemo, useState } from 'react'
import { PlaylistRail } from '../components/music/PlaylistRail'
import { SpotifyRail } from '../components/music/SpotifyRail'
import { Skeleton } from '../components/common/Skeleton'
import { spotifyApi, spotifyAuth } from '../services/spotifyApi'
import { usePlayerStore } from '../store/usePlayerStore'

const HomePage = () => {
  const [spotifyToken, setSpotifyToken] = useState('')
  const [spotifyLoading, setSpotifyLoading] = useState(false)
  const [spotifyError, setSpotifyError] = useState('')
  const [spotifyRows, setSpotifyRows] = useState({ featured: [], hindi: [], arijit: [] })
  const { recentlyPlayed, playlists, likedSongs } = usePlayerStore()

  useEffect(() => {
    const token = spotifyAuth.syncTokenFromCallback()
    if (token) setSpotifyToken(token)
  }, [])

  useEffect(() => {
    if (!spotifyToken) return
    let active = true

    const loadSpotifyRows = async () => {
      setSpotifyLoading(true)
      setSpotifyError('')
      try {
        const [featured, hindi, arijit] = await Promise.all([
          spotifyApi.getFeaturedPlaylists(spotifyToken, 8),
          spotifyApi.searchPlaylists(spotifyToken, 'Hindi Top Hits', 8),
          spotifyApi.searchPlaylists(spotifyToken, "Arijit Singh Hits", 8),
        ])
        if (!active) return
        setSpotifyRows({ featured, hindi, arijit })
      } catch {
        if (!active) return
        spotifyAuth.logout()
        setSpotifyToken('')
        setSpotifyRows({ featured: [], hindi: [], arijit: [] })
        setSpotifyError('Spotify data load failed. Reconnect Spotify and check redirect URI settings.')
      } finally {
        if (active) setSpotifyLoading(false)
      }
    }

    loadSpotifyRows()

    return () => {
      active = false
    }
  }, [spotifyToken])

  const playlistRows = useMemo(() => {
    const localPlaylists = playlists.map((playlist) => ({
      id: playlist.id,
      name: playlist.name,
      subtitle: `${playlist.tracks.length} songs`,
      coverImages: playlist.tracks.slice(0, 4).map((track) => track.image),
    }))

    const builtIns = [
      {
        id: 'liked-songs',
        name: 'Liked Songs',
        subtitle: `${likedSongs.length} songs`,
        coverImages: likedSongs.slice(0, 4).map((track) => track.image),
      },
      {
        id: 'recently-played',
        name: 'Recently Played',
        subtitle: `${recentlyPlayed.length} songs`,
        coverImages: recentlyPlayed.slice(0, 4).map((track) => track.image),
      },
    ]

    return [...builtIns, ...localPlaylists]
  }, [likedSongs, playlists, recentlyPlayed])

  const hasSpotifyRows = spotifyRows.featured.length > 0 || spotifyRows.hindi.length > 0 || spotifyRows.arijit.length > 0

  return (
    <section className="space-y-8">
      <header className="rounded-3xl border border-borderSoft bg-[radial-gradient(circle_at_top_left,rgba(29,185,84,0.2),transparent_38%),linear-gradient(135deg,#0f131d,#090b10)] p-6 shadow-glow">
        <p className="text-xs uppercase tracking-[0.3em] text-[#1DB954]">Spotify mode</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">Hindi, Bollywood and trending playlists</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Jamendo rows are disabled here. Home now shows Spotify playlists only.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {spotifyAuth.isConfigured ? (
            <>
              {!spotifyToken && (
                <button
                  type="button"
                  onClick={() => spotifyAuth.connect()}
                  className="rounded-full border border-[#1DB954]/40 bg-[#1DB954]/15 px-4 py-2 text-sm font-semibold text-[#8ef0b4] transition hover:bg-[#1DB954]/25"
                >
                  Connect Spotify (Free)
                </button>
              )}
              {spotifyToken && (
                <button
                  type="button"
                  onClick={() => {
                    spotifyAuth.logout()
                    setSpotifyToken('')
                    setSpotifyRows({ featured: [], hindi: [], arijit: [] })
                  }}
                  className="rounded-full border border-borderSoft bg-panelSoft px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-white"
                >
                  Disconnect Spotify
                </button>
              )}
            </>
          ) : (
            <p className="text-sm text-amber-300">Set `VITE_SPOTIFY_CLIENT_ID` in `.env` to enable Spotify playlists.</p>
          )}
          <p className="text-xs text-slate-400">Spotify rows are metadata-only and open in Spotify.</p>
        </div>
      </header>

      {spotifyLoading && (
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-8 w-56" />
              <div className="flex gap-4 overflow-hidden">
                {Array.from({ length: 5 }).map((__, j) => (
                  <Skeleton key={j} className="h-60 w-52 shrink-0 rounded-2xl" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!spotifyLoading && spotifyError && (
        <p className="rounded-lg border border-rose-700/50 bg-rose-950/30 p-3 text-sm text-rose-300">{spotifyError}</p>
      )}

      {!spotifyLoading && !spotifyError && spotifyToken && hasSpotifyRows && (
        <div className="space-y-10">
          <SpotifyRail title="Spotify Featured" subtitle="Open in Spotify app/web" playlists={spotifyRows.featured} />
          <SpotifyRail title="Spotify Hindi Top Hits" subtitle="Metadata from Spotify public playlists" playlists={spotifyRows.hindi} />
          <SpotifyRail title="Spotify Arijit Singh's Hits" subtitle="Open playlist to listen on Spotify" playlists={spotifyRows.arijit} />

          <PlaylistRail title="Your Playlists" subtitle="Local saved mixes and quick access rows" showMoreTo="/playlists" playlists={playlistRows} />
        </div>
      )}

      {!spotifyLoading && !spotifyError && (!spotifyToken || !hasSpotifyRows) && (
        <div className="rounded-2xl border border-borderSoft bg-panel p-5 text-sm text-slate-300">
          Connect Spotify to load playlist rows. If you already connected, press `Disconnect Spotify` and connect again.
        </div>
      )}
    </section>
  )
}

export default HomePage
