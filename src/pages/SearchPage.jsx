import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { TrackList } from '../components/music/TrackList'
import { MusicCard } from '../components/music/MusicCard'
import { useDebounce } from '../hooks/useDebounce'
import { jamendoApi } from '../services/jamendoApi'

const emptyResults = { tracks: [], albums: [], artists: [] }

const SearchPage = () => {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query)
  const [results, setResults] = useState(emptyResults)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const initialQuery = searchParams.get('q') || ''
    if (initialQuery) setQuery(initialQuery)
  }, [searchParams])

  useEffect(() => {
    if (!debounced?.trim()) return

    setLoading(true)
    setError('')
    jamendoApi
      .searchAll(debounced)
      .then(setResults)
      .catch(() => setError('Search failed. Please try again.'))
      .finally(() => setLoading(false))
  }, [debounced])

  const clearSearch = () => {
    setResults(emptyResults)
    setError('')
    setLoading(false)
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Search</h1>
      <input
        value={query}
        onChange={(e) => {
          const value = e.target.value
          setQuery(value)
          if (!value.trim()) clearSearch()
        }}
        placeholder="Search tracks, artists, albums"
        className="w-full rounded-xl border border-borderSoft bg-panel px-4 py-3 text-sm outline-none ring-accent/30 focus:ring"
      />
      {loading && <p className="text-sm text-slate-400">Searching...</p>}
      {error && <p className="text-sm text-rose-300">{error}</p>}
      {!!results.artists.length && (
        <div>
          <h2 className="mb-3 text-lg font-semibold">Artists</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {results.artists.map((artist) => (
              <MusicCard key={artist.id} title={artist.name} subtitle="Artist" image={artist.image} to={`/artist/${artist.id}`} />
            ))}
          </div>
        </div>
      )}
      {!!results.albums.length && (
        <div>
          <h2 className="mb-3 text-lg font-semibold">Albums</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {results.albums.map((album) => (
              <MusicCard key={album.id} title={album.name} subtitle={album.artistName} image={album.image} to={`/album/${album.id}`} />
            ))}
          </div>
        </div>
      )}
      {!!results.tracks.length && (
        <div>
          <h2 className="mb-3 text-lg font-semibold">Tracks</h2>
          <TrackList tracks={results.tracks} />
        </div>
      )}
      {!loading && query && !results.tracks.length && !results.albums.length && !results.artists.length && !error && (
        <p className="text-sm text-slate-400">No results found.</p>
      )}
      <p className="text-xs text-slate-500">
        Keyboard: <span className="text-slate-300">Space</span> play/pause, <span className="text-slate-300">Shift + ?/?</span> previous/next.
      </p>
      <Link to="/" className="text-sm text-accent hover:underline">Back to home</Link>
    </section>
  )
}

export default SearchPage
