export default function Projects() {
return (
<main className="max-w-5xl mx-auto px-6 py-12">
<h1 className="text-4xl font-bold mb-6">Projects</h1>
<p className="text-slate-700 mb-6">Here are some examples of Windflow’s impact:</p>
<div className="grid md:grid-cols-2 gap-6">
<div className="p-6 bg-white rounded-lg shadow">
<h2 className="text-2xl font-semibold mb-2">Midwest Repower</h2>
<p>Recycled 100+ turbines and installed new 4MW units, boosting capacity by 35%.</p>
</div>
<div className="p-6 bg-white rounded-lg shadow">
<h2 className="text-2xl font-semibold mb-2">Coastal Upgrade</h2>
<p>Modernized offshore wind farm, cutting maintenance costs by 25%.</p>
</div>
</div>
</main>
);
}