import about from '../assets/about.svg'

export default function About() {
  return (
    <section className="max-w-7xl mx-auto container-px py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold">About Agri‑Advisor</h2>
          <p className="mt-4 text-gray-700">
            We empower growers with actionable insights—combining agronomy best practices with modern tools. 
            Our mission is to improve yield, reduce waste, and make farming more resilient.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="card p-5">
              <p className="text-sm text-gray-500">Focus</p>
              <p className="font-semibold">Soil • Crop • Weather</p>
            </div>
            <div className="card p-5">
              <p className="text-sm text-gray-500">Approach</p>
              <p className="font-semibold">Simple, practical advice</p>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <img src={about} alt="About Agri‑Advisor" className="w-full h-auto rounded-2xl shadow-soft border border-emerald-100" />
        </div>
      </div>
    </section>
  )
}
