import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart, Pizza, Pill, Package } from "lucide-react";


const SLIDES = [
{ icon: Pizza, title: "Food Runs", desc: "From your favorite spots to your sofa." },
{ icon: ShoppingCart, title: "Groceries", desc: "Essentials delivered same-day." },
{ icon: Pill, title: "Pharmacy", desc: "Meds & wellness items — handled with care." },
{ icon: Package, title: "Parcels", desc: "Documents & packages across town." },
];


export function ServicesSlider() {
const [index, setIndex] = useState(0);


const next = () => setIndex((i) => (i + 1) % SLIDES.length);
const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);


useEffect(() => {
const id = setInterval(next, 4000);
return () => clearInterval(id);
}, []);


return (
<section id="services" className="py-20 px-6 bg-white">
<div className="max-w-7xl mx-auto">
<div className="flex items-end justify-between">
<div>
<h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">What We Deliver</h2>
<p className="text-gray-600 mt-2">Tap through our core services.</p>
</div>
<div className="hidden md:flex items-center gap-2">
<button onClick={prev} className="w-10 h-10 grid place-items-center rounded-full border hover:bg-gray-50"> <ChevronLeft /> </button>
<button onClick={next} className="w-10 h-10 grid place-items-center rounded-full border hover:bg-gray-50"> <ChevronRight /> </button>
</div>
</div>


<div className="mt-8 relative overflow-hidden">
<div
className="flex transition-transform duration-500"
style={{ transform: `translateX(-${index * 100}%)`, width: `${SLIDES.length * 100}%` }}
>
{SLIDES.map((_, i) => (
<button key={i} onClick={() => setIndex(i)} className={`w-2.5 h-2.5 rounded-full ${i === index ? "bg-yellow-500" : "bg-gray-300"}`} />
))}
</div>
</div>
</div>
</section>
);
}