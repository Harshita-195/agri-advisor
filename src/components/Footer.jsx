export default function Footer() {
  return (
    <footer className="mt-10 border-t border-emerald-100 bg-white/70 backdrop-blur">
      <div className="max-w-7xl mx-auto container-px py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Agri‑Advisor. All rights reserved.</p>
        <div className="flex gap-4">
          <a className="hover:text-emerald-700" href="#">Privacy</a>
          <a className="hover:text-emerald-700" href="#">Terms</a>
          <a className="hover:text-emerald-700" href="#">Contact</a>
        </div>
      </div>
    </footer>
  )
}
