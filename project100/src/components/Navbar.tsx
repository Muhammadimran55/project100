import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-purple-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-extrabold text-pink-300 tracking-wide">
          Equality
        </Link>
        <div className="space-x-6">
          <Link href="/" className="hover:text-pink-400">Home</Link>
          <Link href="/problems" className="hover:text-pink-400">Problems</Link>
          <Link href="/solutions" className="hover:text-pink-400">Solutions</Link>
          <Link href="/results" className="hover:text-pink-400">Results</Link>
          <Link href="/contact" className="hover:text-pink-400">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
