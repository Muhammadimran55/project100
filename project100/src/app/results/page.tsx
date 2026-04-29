export default function ResultsPage() {
  const results = [
    "Economic growth through equal opportunities",
    "Improved education and literacy rates",
    "Safer societies with less violence",
    "Increased innovation with diverse leadership",
    "Fairer and more just communities worldwide",
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Results of Gender Equality</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((result, i) => (
          <div key={i} className="p-6 bg-gradient-to-br from-pink-200 to-purple-200 border rounded shadow hover:shadow-xl transition">
            <h3 className="font-bold text-xl">{result}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}
