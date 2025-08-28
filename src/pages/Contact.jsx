import contact from '../assets/contact.svg'

export default function Contact() {
  return (
    <section className="max-w-7xl mx-auto container-px py-14">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-6">
          <h2 className="text-2xl font-bold">Contact Us</h2>
          <p className="mt-2 text-gray-700">Have a question or want to collaborate? Send us a message.</p>
          <form className="mt-6 grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/80 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-400" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/80 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-400" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea rows="4" className="mt-1 w-full rounded-xl border border-emerald-200 bg-white/80 p-3 focus:outline-none focus:ring-2 focus:ring-emerald-400" placeholder="How can we help?" />
            </div>
            <button className="btn-primary w-fit">Send Message</button>
          </form>
        </div>
        <div className="hidden md:block">
          <img src={contact} alt="Contact" className="w-full h-auto rounded-2xl shadow-soft border border-emerald-100" />
        </div>
      </div>
    </section>
  )
}
