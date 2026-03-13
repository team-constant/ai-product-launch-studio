"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function UploadPage() {

  const router = useRouter()

  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFile = (e: any) => {

    const selected = e.target.files[0]

    if (selected) {
      setFile(selected)
      setPreview(URL.createObjectURL(selected))
    }
  }

  const uploadProduct = async () => {

    if (!file) return

    setLoading(true)

    const formData = new FormData()
    formData.append("file", file)

    await fetch("http://127.0.0.1:8000/upload-product", {
      method: "POST",
      body: formData
    })

    setLoading(false)

    router.push("/dashboard/generator")
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="bg-white shadow-xl rounded-xl p-10 w-[600px]">

        <h1 className="text-3xl font-bold mb-2">
          Upload Product Image
        </h1>

        <p className="text-gray-500 mb-8">
          Upload your product image to generate a complete AI product launch kit.
        </p>

        {/* Upload Area */}

        <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition">

          {preview ? (

            <img
              src={preview}
              className="h-48 object-contain rounded-lg"
            />

          ) : (

            <>
              <p className="text-lg font-medium">
                Drag & Drop Product Image
              </p>

              <p className="text-gray-400 text-sm">
                or click to browse
              </p>
            </>

          )}

          <input
            type="file"
            className="hidden"
            onChange={handleFile}
          />

        </label>

        {/* Button */}

        <button
          onClick={uploadProduct}
          disabled={!file}
          className="mt-8 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-medium hover:scale-105 transition disabled:opacity-50"
        >

          {loading ? "Uploading..." : "Generate AI Launch Kit"}

        </button>

      </div>

    </div>

  )
}