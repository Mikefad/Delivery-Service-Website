import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";


function CountUp({ end = 100, duration = 1500 }) {
const ref = useRef(null);
const inView = useInView(ref, { once: true, margin: "-20%" });
const [value, setValue] = useState(0);


useEffect(() => {
if (!inView) return;
let start = 0;
const startTime = performance.now();
const tick = (now) => {
const p = Math.min(1, (now - startTime) / duration);
const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
const next = Math.floor(start + (end - start) * eased);
setValue(next);
if (p < 1) requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
}, [inView, end, duration]);


return (
<span ref={ref} className="tabular-nums">{value}</span>
);
}


export function Stats() {
return (
<section className="py-20 px-6 bg-gradient-to-b from-yellow-50 to-white border-y border-yellow-100">
<div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
<div>
<div className="text-4xl font-extrabold text-gray-900"><CountUp end={500} />+</div>
<p className="text-gray-600">Deliveries / week</p>
</div>
<div>
<div className="text-4xl font-extrabold text-gray-900"><CountUp end={99} />%</div>
<p className="text-gray-600">On-time rate</p>
</div>
<div>
<div className="text-4xl font-extrabold text-gray-900"><CountUp end={24} />/7</div>
<p className="text-gray-600">Support</p>
</div>
<div>
<div className="text-4xl font-extrabold text-gray-900"><CountUp end={5} />★</div>
<p className="text-gray-600">Average rating</p>
</div>
</div>
</section>
);
}