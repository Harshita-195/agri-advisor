import { NavLink } from 'react-router-dom'
import { Sprout } from 'lucide-react'

const navLinkClass = ({ isActive }) =>
  'relative px-3 py-2 rounded-xl transition ' +
  (isActive
    ? 'text-emerald-700 bg-emerald-100'
    : 'text-gray-700 hover:text-emerald-700 hover:bg-emerald-50')

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-emerald-100">
      <div className="max-w-7xl mx-auto container-px">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-soft">
              <Sprout size={20} />
            </div>
            <span className="font-bold text-lg">Agri‑Advisor</span>
          </div>
          <nav className="flex items-center gap-1">
            <NavLink to="/" className={navLinkClass} end>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/services" className={navLinkClass}>Services</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}
