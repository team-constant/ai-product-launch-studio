import Image from "next/image"
import Link from "next/link"
import { Wand2 } from "lucide-react"

export default function Home() {

  return (

    <main className="flex flex-col items-center justify-center text-center p-10">

      {/* Hero Section */}

      <h1 className="text-5xl font-bold text-gray-800 mb-4">
        AI Product Description Generator
      </h1>

      <p className="text-gray-600 text-lg max-w-xl mb-8">
        Upload a product image and let AI generate professional
        e-commerce descriptions automatically.
      </p>

      <Link
        href="/login"
        className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 hover:bg-indigo-700 transition"
      >
      
        Try AI Generator
      </Link>

      {/* Image Section */}

      <div className="mt-12 shadow-xl rounded-xl overflow-hidden hover:scale-105 transition">

        <Image
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796"
          alt="AI"
          width={600}
          height={400}
        />

      </div>

    </main>

  )
}