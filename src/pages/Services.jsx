import { Sprout, CloudSun, TestTube2, Tractor, Leaf, Droplets } from 'lucide-react'

const services = [
  {
    title: 'Crop Advisory',
    desc: 'Seasonal crop planning, variety selection, and best‑practice schedules.',
    icon: Sprout,
  },
  {
    title: 'Weather Insights',
    desc: 'Actionable guidance based on local weather patterns and forecasts.',
    icon: CloudSun,
  },
  {
    title: 'Soil Testing',
    desc: 'Interpret soil test results and get nutrient management recommendations.',
    icon: TestTube2,
  },
  {
    title: 'Farm Operations',
    desc: 'Seeding to harvest—optimize field activities and resource use.',
    icon: Tractor,
  },
  {
    title: 'Pest & Disease Tips',
    desc: 'Early signs, prevention steps, and integrated management ideas.',
    icon: Leaf,
  },
  {
    title: 'Irrigation Planning',
    desc: 'Water scheduling tailored to crop growth stages and soil.',
    icon: Droplets,
  },
]

export default function Services() {
  return (
    <section className="max-w-7xl mx-auto container-px py-14">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold">Services</h2>
        <p className="mt-3 text-gray-700">A modular set of advisory features designed to support growers at every step.</p>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ title, desc, icon: Icon }) => (
          <div key={title} className="card p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-soft">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-lg">{title}</h3>
            </div>
            <p className="mt-3 text-gray-700">{desc}</p>
            <button className="mt-5 btn-primary">Explore</button>
          </div>
        ))}
      </div>
    </section>
  )
}
