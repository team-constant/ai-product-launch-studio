"use client"

export default function History(){

return(

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Generation History
</h1>

<div className="bg-white p-6 rounded-xl shadow-lg">

<p className="text-gray-500">
Your generated product listings will appear here.
</p>

<table className="w-full mt-6">

<thead>

<tr className="border-b">

<th className="text-left p-2">Product</th>
<th className="text-left p-2">Date</th>
<th className="text-left p-2">Status</th>

</tr>

</thead>

<tbody>

<tr className="border-b">

<td className="p-2">Sample Product</td>
<td className="p-2">Today</td>
<td className="p-2 text-green-500">Generated</td>

</tr>

</tbody>

</table>

</div>

</div>

)
}