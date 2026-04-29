export default function SolutionsPage() {
  const solutions = [
    "Equal pay policies across industries",
    "Promoting education for girls globally",
    "Stronger laws against gender-based violence",
    "Encouraging women in leadership & politics",
    "Awareness campaigns against stereotypes",
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Solutions to Achieve Equality</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {solutions.map((solution, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">✅ {solution}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}
