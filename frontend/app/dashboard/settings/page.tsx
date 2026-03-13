"use client"

export default function Settings(){

return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Account Settings
</h1>

<div className="bg-white p-8 rounded-xl shadow-lg w-96">

<label className="block mb-2">Name</label>

<input
className="border p-2 rounded w-full mb-4"
placeholder="Your name"
/>

<label className="block mb-2">Email</label>

<input
className="border p-2 rounded w-full mb-6"
placeholder="Your email"
/>

<button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
Save Changes
</button>

</div>

</div>

)
}