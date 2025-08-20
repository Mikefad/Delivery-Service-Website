import { ArrowRight } from "lucide-react";


export function CTA() {
return (
<section id="cta" className="py-20 px-6">
<div className="max-w-7xl mx-auto bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-3xl p-10 md:p-14 text-white shadow-lg">
<div className="flex flex-col md:flex-row items-center justify-between gap-6">
<div>
<h3 className="text-3xl md:text-4xl font-extrabold">Ready to get it delivered?</h3>
<p className="text-white/90 mt-2">Order now and a nearby rider will pick it up in minutes.</p>
</div>
<a href="#" className="inline-flex items-center gap-2 bg-white text-yellow-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-50">
Book a Delivery <ArrowRight className="w-4 h-4" />
</a>
</div>
</div>
</section>
);
}