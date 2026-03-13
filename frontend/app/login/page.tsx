"use client"

import { useState } from "react"

export default function Login(){

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const login = async () => {

    const res = await fetch(
      `http://127.0.0.1:8000/login?email=${email}&password=${password}`,
      { method:"POST" }
    )

    const data = await res.json()

    if(data.message === "Login successful"){

      localStorage.setItem("loggedIn","true")

      window.location.href="/dashboard"

    } else {

      alert("Invalid login")

    }
  }

  return(

    <div className="flex justify-center items-center h-screen">

      <div className="bg-white p-10 rounded-xl shadow-xl w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          placeholder="Email"
          className="w-full border p-2 rounded mb-4"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          className="w-full border p-2 rounded mb-6"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 shadow-md transition"
        >
          Login
        </button>

      </div>

    </div>
  )
}