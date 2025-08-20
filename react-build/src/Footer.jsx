import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";


export function Footer() {
return (
<footer className="bg-yellow-500 text-white mt-24">
<div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
<div>
<h4 className="text-2xl font-extrabold">SwiftDrop</h4>
<p className="text-white/90 mt-2">Local delivery made better — fast, safe, and affordable across Rahim Yar Khan.</p>
</div>
<div>
<h5 className="font-semibold mb-3">Company</h5>
<ul className="space-y-2 text-white/90">
<li><a href="#features" className="hover:underline">Features</a></li>
<li><a href="#process" className="hover:underline">How it works</a></li>
<li><a href="#services" className="hover:underline">Services</a></li>
<li><a href="#reviews" className="hover:underline">Reviews</a></li>
</ul>
</div>
<div>
<h5 className="font-semibold mb-3">Support</h5>
<ul className="space-y-2 text-white/90">
<li><a href="#" className="hover:underline">Help Center</a></li>
<li><a href="#" className="hover:underline">Safety</a></li>
<li><a href="#" className="hover:underline">Terms</a></li>
<li><a href="#" className="hover:underline">Privacy</a></li>
</ul>
</div>
<div>
<h5 className="font-semibold mb-3">Contact</h5>
<p className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@swiftdrop.com</p>
<p className="flex items-center gap-2 mt-2"><Phone className="w-4 h-4" /> +92 300 000 0000</p>
<div className="flex gap-4 mt-4">
<a href="#" aria-label="Facebook" className="hover:text-yellow-100"><Facebook /></a>
<a href="#" aria-label="Instagram" className="hover:text-yellow-100"><Instagram /></a>
<a href="#" aria-label="Twitter" className="hover:text-yellow-100"><Twitter /></a>
</div>
</div>
</div>
<div className="border-t border-yellow-400">
<div className="max-w-7xl mx-auto px-6 py-6 text-sm text-white/90 flex flex-col md:flex-row items-center justify-between">
<span>© {new Date().getFullYear()} SwiftDrop. All rights reserved.</span>
<span>Built with love in Rahim Yar Khan.</span>
</div>
</div>
</footer>
);
}