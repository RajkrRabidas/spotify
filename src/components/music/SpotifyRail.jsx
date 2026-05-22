export const SpotifyRail = ({ title, subtitle, playlists = [] }) => {
  if (!playlists.length) return null

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {playlists.map((playlist) => (
          <a
            key={playlist.id}
            href={playlist.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="group w-52 shrink-0 overflow-hidden rounded-2xl border border-borderSoft bg-panel p-3 transition duration-300 hover:-translate-y-1 hover:border-[#1DB954]/40"
          >
            <img
              src={playlist.image}
              alt={playlist.name}
              loading="lazy"
              className="mb-3 h-44 w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
            />
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#1DB954]">Spotify</p>
            <h3 className="truncate text-base font-semibold text-white">{playlist.name}</h3>
            <p className="truncate text-sm text-slate-400">{playlist.subtitle}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
