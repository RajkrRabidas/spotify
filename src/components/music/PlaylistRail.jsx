import { Link } from 'react-router-dom'
import { imageOrFallback } from '../../utils/format'

export const PlaylistRail = ({ title, subtitle, showMoreTo, playlists = [] }) => {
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
        {playlists.map((playlist) => (
          <Link
            key={playlist.id}
            to="/playlists"
            className="group w-56 shrink-0 overflow-hidden rounded-2xl border border-borderSoft bg-panel p-3 transition hover:-translate-y-1 hover:border-accent/30"
          >
            <div className="grid h-44 grid-cols-2 gap-2 rounded-xl bg-panelSoft p-2">
              {playlist.coverImages.slice(0, 4).map((cover, index) => (
                <img
                  key={`${playlist.id}-${index}`}
                  src={imageOrFallback(cover)}
                  alt={playlist.name}
                  loading="lazy"
                  className="h-full w-full rounded-lg object-cover"
                />
              ))}
              {playlist.coverImages.length === 0 && <div className="col-span-2 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900" />}
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.35em] text-slate-500">Playlist</p>
            <h3 className="truncate text-base font-semibold text-white">{playlist.name}</h3>
            <p className="truncate text-sm text-slate-400">{playlist.subtitle}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
