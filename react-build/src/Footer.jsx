// components/Footer.jsx
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";


export default function Footer() {
return (
<footer
id="contact"
className="bg-yellow-500 text-white py-16 px-6 mt-24 border-t border-yellow-400 shadow-inner"
>
<div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
<div>
<h3 className="text-xl font-bold mb-4">SwiftDrop</h3>
<p className="text-sm">
Local delivery made better. We bring your goods to your door with speed,
care, and a human touch.
</p>
</div>


<div>
<h4 className="font-semibold mb-4">Quick Links</h4>
<ul className="space-y-2 text-sm">
<li><a href="#features" className="hover:underline">Features</a></li>
<li><a href="#about" className="hover:underline">About</a></li>
<li><a href="#testimonials" className="hover:underline">Testimonials</a></li>
<li><a href="#" className="hover:underline">Book Now</a></li>
</ul>
</div>


<div>
<h4 className="font-semibold mb-4">Contact Us</h4>
<p className="flex items-center gap-2 text-sm">
<Mail className="w-4 h-4" /> support@swiftdrop.com
</p>
<div className="flex gap-4 mt-4">
<a href="#" className="hover:text-white/80 transition">
<Facebook className="w-5 h-5" />
</a>
<a href="#" className="hover:text-white/80 transition">
<Instagram className="w-5 h-5" />
</a>
<a href="#" className="hover:text-white/80 transition">
<Twitter className="w-5 h-5" />
</a>
</div>
</div>
</div>


<div className="text-center mt-12 text-sm text-white/80">
&copy; {new Date().getFullYear()} SwiftDrop. All rights reserved.
</div>
</footer>
);
}