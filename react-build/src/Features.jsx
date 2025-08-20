import { motion } from "framer-motion";
import { Timer, MapPin, ShieldCheck, Wallet } from "lucide-react";


const FEATURES = [
{ icon: Timer, title: "Lightning Fast", desc: "60 minutes or less within city limits." },
{ icon: MapPin, title: "Hyper-Local", desc: "We know every street in Rahim Yar Khan." },
{ icon: ShieldCheck, title: "Safe & Reliable", desc: "Background-checked riders. Tamper-safe handling." },
{ icon: Wallet, title: "Affordable", desc: "Transparent pricing with no surprises." },
];


export function Features() {
return (
<section id="features" className="py-20 px-6 bg-gray-50">
<div className="max-w-7xl mx-auto">
<h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center">Why Choose <span className="text-yellow-500">SwiftDrop</span>?</h2>
<p className="text-gray-600 text-center mt-3 max-w-2xl mx-auto">Designed for speed, built for trust.</p>
<div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 mt-12">
{FEATURES.map((f, i) => {
const Icon = f.icon;
return (
<motion.div
key={f.title}
initial={{ opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.5, delay: i * 0.05 }}
className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
>
<div className="w-12 h-12 rounded-xl bg-yellow-100 text-yellow-600 grid place-items-center mb-4 group-hover:scale-105 transition">
<Icon className="w-6 h-6" />
</div>
<h3 className="font-semibold text-gray-900">{f.title}</h3>
<p className="text-gray-600 mt-1">{f.desc}</p>
</motion.div>
);
})}
</div>
</div>
</section>
);
}