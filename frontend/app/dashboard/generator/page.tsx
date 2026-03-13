"use client"

import { useState } from "react"
import { useDropzone } from "react-dropzone"
import ReactMarkdown from "react-markdown"

export default function Generator() {

  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState("")
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const onDrop = (acceptedFiles: File[]) => {
    const uploaded = acceptedFiles[0]

    if (!uploaded) return

    setFile(uploaded)
    setPreview(URL.createObjectURL(uploaded))
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] }
  })

  const generateLaunch = async () => {

    if (!file) return

    setLoading(true)

    try {

      const res = await fetch(
        `http://127.0.0.1:8000/launch-product?file_path=uploads/${file.name}`,
        { method: "POST" }
      )

      const data = await res.json()

      setResult(data)

    } catch (error) {
      console.error(error)
    }

    setLoading(false)
  }

  return (

    <div className="p-12 bg-gray-50 min-h-screen">

      {/* HEADER */}

      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          🚀 AI Product Launch Generator
        </h1>

        <p className="text-gray-600">
          Upload your product image and generate a complete AI launch kit instantly.
        </p>
      </div>


      {/* UPLOAD AREA */}

      <div
        {...getRootProps()}
        className="border-2 border-dashed border-gray-300 p-10 rounded-xl text-center cursor-pointer bg-white hover:border-blue-500 transition"
      >

        <input {...getInputProps()} />

        {preview ? (

          <img
            src={preview}
            className="mx-auto h-52 object-contain rounded-lg"
          />

        ) : (

          <div>
            <p className="text-lg font-medium">
              Drag & Drop Product Image
            </p>

            <p className="text-gray-500">
              or click to upload
            </p>
          </div>

        )}

      </div>


      {/* GENERATE BUTTON */}

      {file && (

        <div className="mt-6">

          <button
            onClick={generateLaunch}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg shadow hover:scale-105 transition"
          >
            Generate AI Launch Kit
          </button>

        </div>

      )}


      {/* LOADING */}

      {loading && (

        <div className="mt-10 text-lg font-medium animate-pulse">
          Generating your AI launch kit...
        </div>

      )}


      {/* RESULTS */}

      {result && (

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-3">📦 Product Info</h2>
            <ReactMarkdown>{result.product_info}</ReactMarkdown>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-3">🔍 SEO Keywords</h2>
            <ReactMarkdown>{result.seo}</ReactMarkdown>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-3">📦 Packaging Guide</h2>
            <ReactMarkdown>{result.packaging}</ReactMarkdown>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-3">💰 Price Suggestion</h2>
            <ReactMarkdown>{result.price_suggestion}</ReactMarkdown>
          </div>

        </div>

      )}

    </div>
  )
}