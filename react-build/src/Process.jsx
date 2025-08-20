import { motion } from "framer-motion";


const STEPS = [
{ n: "01", title: "Tell us what you need", desc: "Pick a service, add pickup & drop-off." },
{ n: "02", title: "We pick it up", desc: "A nearby rider accepts and collects instantly." },
{ n: "03", title: "Track & receive", desc: "Live tracking until it arrives at your door." },
];


export function Process() {
return (
<section id="process" className="py-20 px-6 bg-white">
<div className="max-w-7xl mx-auto">
<h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center">Our Seamless Process</h2>
<div className="mt-12 grid md:grid-cols-3 gap-8">
{STEPS.map((s, i) => (
<motion.div
key={s.n}
initial={{ opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.5, delay: i * 0.1 }}
className="relative bg-gray-50 rounded-2xl p-6 border border-gray-100"
>
<span className="absolute -top-4 left-6 bg-yellow-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">{s.n}</span>
<h3 className="mt-4 font-semibold text-gray-900 text-lg">{s.title}</h3>
<p className="text-gray-600 mt-1">{s.desc}</p>
</motion.div>
))}
</div>
</div>
</section>
);
}