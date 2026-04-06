import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
    isActive
      ? 'bg-terracotta/20 text-terracotta border-l-2 border-terracotta'
      : 'text-cream/50 hover:text-cream hover:bg-cream/5 border-l-2 border-transparent'
  }`

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { signOut } = useAuth()

  function handleLogout() {
    signOut()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-charcoal flex">
      {/* Sidebar */}
      <aside className="w-56 bg-charcoal-800 border-r border-cream/10 flex flex-col flex-shrink-0">
        <div className="p-5 border-b border-cream/10">
          <div className="text-lg font-serif text-cream">🔥 Yönetim</div>
          <div className="text-[10px] text-cream/30 tracking-widest uppercase mt-0.5">Ali Baba Kebapçısı</div>
        </div>

        <nav className="flex-1 py-4">
          <NavLink to="/admin/reservations" className={navLinkClass}>
            <span>📅</span> Rezervasyonlar
          </NavLink>
          <NavLink to="/admin/archive" className={navLinkClass}>
            <span>🗃</span> Geçmiş
          </NavLink>
          <NavLink to="/admin/menu" className={navLinkClass}>
            <span>🍽</span> Menü Yönetimi
          </NavLink>
        </nav>

        <div className="p-4 border-t border-cream/10">
          <button
            onClick={handleLogout}
            className="w-full text-[11px] text-cream/40 hover:text-red-400 transition-colors py-2 tracking-widest uppercase"
          >
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
