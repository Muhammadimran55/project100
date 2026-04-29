export default function ContactPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <p className="mb-6">Be part of the global movement for gender equality 🌍</p>
      <form className="space-y-4 max-w-lg">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Your Message" className="w-full p-3 border rounded h-32" />
        <button type="submit" className="bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800">
          Send Message
        </button>
      </form>
    </div>
  )
}
