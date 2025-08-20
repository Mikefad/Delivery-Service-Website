// components/About.jsx
import { motion } from "framer-motion";


export function About() {
return (
<section id="about" className="bg-white py-20 px-6 border-t border-b border-gray-100">
<div className="max-w-6xl mx-auto">
<motion.h2
className="text-4xl font-extrabold text-center text-gray-800 mb-8"
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
>
About SwiftDrop
</motion.h2>
<motion.div
className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto text-center"
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, delay: 0.2 }}
>
<p>
<strong className="text-yellow-500">SwiftDrop</strong> was born out of the need for
efficient, reliable, and people-first local delivery in Rahim Yar Khan.
With years of collective experience in logistics and customer service,
we’re committed to making delivery not just fast — but delightful.
</p>
</motion.div>
</div>
</section>
);
}

export default About