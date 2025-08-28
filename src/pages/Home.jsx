import hero from '../assets/hero.svg'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="relative">
      <div className="absolute inset-0 -z-10 opacity-30">
        <img src={hero} alt="Farm fields" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-7xl mx-auto container-px py-24 sm:py-28">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Smarter Farming, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">Better Yields</span>
          </h1>
          <p className="mt-5 text-lg text-gray-700">
            Agri‑Advisor helps farmers make data‑driven decisions with crop planning, soil insights, and weather‑aware recommendations.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Link to="/services" className="btn-primary inline-flex items-center gap-2">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="px-5 py-3 rounded-2xl border border-emerald-200 text-emerald-700 bg-white/70 backdrop-blur hover:bg-white shadow-soft">
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
