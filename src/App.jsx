import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Sidebar } from './components/layout/Sidebar'
import { PlayerBar } from './components/player/PlayerBar'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

const HomePage = lazy(() => import('./pages/HomePage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const AlbumPage = lazy(() => import('./pages/AlbumPage'))
const ArtistPage = lazy(() => import('./pages/ArtistPage'))
const LikedPage = lazy(() => import('./pages/LikedPage'))
const PlaylistsPage = lazy(() => import('./pages/PlaylistsPage'))

const PageLoading = () => <div className="rounded-xl border border-borderSoft bg-panel p-6 text-sm text-slate-300">Loading page...</div>

const App = () => {
  useKeyboardShortcuts()

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#192033_0,#090b10_45%)]">
      <div className="mx-auto flex max-w-7xl gap-0">
        <Sidebar />
        <main className="w-full px-4 pb-28 pt-4 md:px-6 lg:pb-24">
          <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/album/:albumId" element={<AlbumPage />} />
              <Route path="/artist/:artistId" element={<ArtistPage />} />
              <Route path="/liked" element={<LikedPage />} />
              <Route path="/playlists" element={<PlaylistsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
      <div className="hidden lg:block">
        <PlayerBar />
      </div>
      <div className="lg:hidden">
        <PlayerBar mobile />
      </div>
    </div>
  )
}

export default App
