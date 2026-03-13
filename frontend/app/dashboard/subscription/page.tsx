"use client"

export default function Subscription(){

return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Subscription Plans
</h1>

<div className="grid grid-cols-2 gap-6">

<div className="bg-white p-8 rounded-xl shadow-lg">

<h2 className="text-xl font-semibold mb-2">
Free Plan
</h2>

<p className="text-gray-500 mb-4">
5 AI generations
</p>

<p className="text-3xl font-bold">
$0
</p>

</div>

<div className="bg-white p-8 rounded-xl shadow-lg border-2 border-indigo-600">

<h2 className="text-xl font-semibold mb-2">
Pro Plan
</h2>

<p className="text-gray-500 mb-4">
Unlimited AI generations
</p>

<p className="text-3xl font-bold mb-4">
$10/month
</p>

<button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
Upgrade
</button>

</div>

</div>

</div>

)
}