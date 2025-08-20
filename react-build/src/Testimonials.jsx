// components/Testimonials.jsx
import { Quote } from "lucide-react";
import { motion } from "framer-motion";


const testimonials = [
{
name: "Ayesha K.",
quote:
"SwiftDrop never fails me. They've helped me deliver groceries to my parents on time, every time.",
},
{
name: "Ali R.",
quote:
"Quick, easy, professional. Love the interface and the people behind the service.",
},
{
name: "Sana Z.",
quote:
"Feels like a premium delivery experience. Glad to see local businesses innovate!",
},
];


export function Testimonials() {
return (
<section id="testimonials" className="py-24 px-6 bg-gray-50 border-t">
<div className="max-w-6xl mx-auto">
<h2 className="text-4xl font-bold text-center text-gray-800 mb-14">
What Our Customers Say
</h2>
<div className="grid gap-10 md:grid-cols-3">
{testimonials.map((t, i) => (
<motion.div
key={i}
className="relative bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ delay: i * 0.2, duration: 0.6 }}
viewport={{ once: true }}
>
<Quote className="text-yellow-400 w-8 h-8 mb-4" />
<p className="text-gray-700 italic mb-6">"{t.quote}"</p>
<h4 className="font-semibold text-yellow-600">— {t.name}</h4>
</motion.div>
))}
</div>
</div>
</section>
);
}

export default Testimonials