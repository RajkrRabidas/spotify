import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/search', label: 'Search' },
  { to: '/liked', label: 'Liked' },
  { to: '/playlists', label: 'Playlists' },
]

export const Sidebar = () => (
  <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-borderSoft bg-panel/70 p-6 backdrop-blur lg:block">
    <Link to="/" className="mb-10 block text-2xl font-bold tracking-tight text-white">
      Rhythmix
    </Link>
    <nav className="space-y-2">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `block rounded-lg px-4 py-3 text-sm font-medium transition ${
              isActive ? 'bg-accent/20 text-accent' : 'text-slate-300 hover:bg-panelSoft hover:text-white'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  </aside>
)
