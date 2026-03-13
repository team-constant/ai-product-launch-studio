import "./globals.css"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">

        {/* Navbar */}
        <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-indigo-600"
          >
            <Sparkles className="w-5 h-5" />
            AutoList AI
          </Link>

          {/* Auth Buttons */}
          <div className="flex items-center gap-6">

            <Link
              href="/login"
              className="hover:text-indigo-600 transition"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 shadow-md transition"
            >
              Register
            </Link>

          </div>

        </nav>

        {/* Page Content */}
        <main>{children}</main>

      </body>
    </html>
  )
}