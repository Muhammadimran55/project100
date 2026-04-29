export default function HomePage() {
  return (
    <div>
      <section className="h-[500px] flex flex-col items-center justify-center text-center bg-gradient-to-r from-purple-900 to-pink-700 text-white rounded-lg shadow-xl">
        <h1 className="text-5xl font-extrabold mb-4">Gender Equality for a Better World</h1>
        <p className="text-lg mb-6">Empowering women and men equally for progress, justice, and peace 🌍✨</p>
        <a href="/problems" className="bg-yellow-400 text-black px-6 py-3 rounded font-bold hover:bg-yellow-300">
          Discover More
        </a>
      </section>

      <section className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Problems", desc: "Explore gender inequality issues worldwide.", link: "/problems" },
          { title: "Solutions", desc: "Discover ways to achieve gender equality.", link: "/solutions" },
          { title: "Results", desc: "See the positive outcomes of equality.", link: "/results" },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:border-purple-600 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.desc}</p>
            <a href={item.link} className="text-purple-700 font-semibold">Read More →</a>
          </div>
        ))}
      </section>
    </div>
  )
}
