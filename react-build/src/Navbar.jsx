// components/Navbar.jsx
import { Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-2">
          <Truck className="text-yellow-500 w-6 h-6" />
          <span className="text-xl font-bold text-gray-800">SwiftDrop</span>
        </div>
        <div className="hidden md:flex gap-6 text-gray-600 font-medium">
          <a href="#features" className="hover:text-yellow-500">Features</a>
          <a href="#about" className="hover:text-yellow-500">About</a>
          <a href="#testimonials" className="hover:text-yellow-500">Reviews</a>
          <a href="#contact" className="hover:text-yellow-500">Contact</a>
        </div>
        <button className="md:hidden text-yellow-500">☰</button>
      </div>
    </motion.nav>
  );
}
