import "./globals.css"
import Navbar from "@/components/Navbar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gender Equality",
  description: "Awareness website on Gender Equality worldwide",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-pink-50 to-purple-100 text-gray-800">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        
      </body>
    </html>
  )
}
