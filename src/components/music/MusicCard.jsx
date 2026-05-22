import { Link } from 'react-router-dom'
import { imageOrFallback } from '../../utils/format'

export const MusicCard = ({ title, subtitle, image, to, onClick, compact = false, tag = 'Hindi' }) => {
  const body = (
    <div className="group overflow-hidden rounded-2xl border border-borderSoft bg-panel p-3 shadow-glow transition duration-300 hover:-translate-y-1 hover:border-accent/30">
      <img
        src={imageOrFallback(image)}
        alt={title}
        loading="lazy"
        className={`mb-3 w-full rounded-xl object-cover transition duration-500 group-hover:scale-105 ${compact ? 'h-32' : 'h-44'}`}
      />
      <p className="text-[11px] uppercase tracking-[0.35em] text-slate-500">{tag}</p>
      <h3 className="truncate text-base font-semibold text-white">{title}</h3>
      <p className="truncate text-sm text-slate-400">{subtitle}</p>
    </div>
  )

  if (to) {
    return <Link to={to}>{body}</Link>
  }

  return (
    <button type="button" onClick={onClick} className="w-full text-left">
      {body}
    </button>
  )
}
