export default function ProblemsPage() {
  const issues = [
    "Gender pay gap in workplaces worldwide",
    "Limited access to education for women and girls",
    "Gender-based violence and discrimination",
    "Lack of representation in leadership roles",
    "Cultural stereotypes and unequal opportunities",
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Problems in Gender Equality</h1>
      <ul className="space-y-4">
        {issues.map((issue, i) => (
          <li key={i} className="p-4 border rounded shadow hover:shadow-lg transition">
            🚫 {issue}
          </li>
        ))}
      </ul>
    </div>
  )
}
