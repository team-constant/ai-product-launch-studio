"use client"

import { useEffect } from "react"
import Link from "next/link"

import {
  LayoutDashboard,
  Sparkles,
  History,
  Settings,
  CreditCard,
  LogOut
} from "lucide-react"

export default function Dashboard(){

  useEffect(()=>{
    const loggedIn = localStorage.getItem("loggedIn")

    if(!loggedIn){
      window.location.href="/login"
    }
  },[])

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <div className="w-64 bg-white shadow-xl p-6 flex flex-col">

        <h2 className="text-2xl font-bold text-indigo-600 mb-10">
          AutoList AI
        </h2>

        <nav className="flex flex-col gap-4 flex-1">

          <Link href="/dashboard">Dashboard</Link>

            

          <Link href="/dashboard/generator">AI Generator</Link>

          <Link href="/dashboard/history">History</Link>

          <Link href="/dashboard/settings">Settings</Link>

          <Link href="/dashboard/subscription">Subscription</Link>

        </nav>

        {/* Logout */}

        <button
          onClick={()=>{
            localStorage.removeItem("loggedIn")
            window.location.href="/"
          }}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-100 transition"
        >
          <LogOut size={20}/>
          Logout
        </button>

      </div>

      {/* MAIN CONTENT */}

      <div className="flex-1 p-10">

        <h1 className="text-3xl font-bold mb-8">
          Dashboard
        </h1>

        {/* Cards */}

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">

            <h3 className="text-xl font-semibold mb-2">
              AI Product Generator
            </h3>

            <p className="text-gray-500 mb-4">
              Generate product listings automatically.
            </p>

            <Link
              href="/upload"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Open Generator
            </Link>

          </div>


          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">

            <h3 className="text-xl font-semibold mb-2">
              Free Usage
            </h3>

            <p className="text-gray-500">
              Remaining free generations
            </p>

            <p className="text-4xl font-bold mt-4 text-indigo-600">
              5
            </p>

          </div>


          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">

            <h3 className="text-xl font-semibold mb-2">
              Upgrade Plan
            </h3>

            <p className="text-gray-500 mb-4">
              Unlock unlimited generations
            </p>

            <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
              Upgrade
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}