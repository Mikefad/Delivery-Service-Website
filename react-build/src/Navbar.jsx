// components/Navbar.jsx
import { useState } from "react";
import { Truck, PhoneCall, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100"
    >
      {/* Top row */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Truck className="w-6 h-6 text-yellow-500" />
          <span className="font-extrabold text-xl text-gray-900">SwiftDrop</span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#features" className="hover:text-gray-900">Features</a>
          <a href="#process" className="hover:text-gray-900">How it works</a>
          <a href="#services" className="hover:text-gray-900">Services</a>
          <a href="#reviews" className="hover:text-gray-900">Reviews</a>
        </div>

        {/* Desktop CTA */}
        <a
          href="#cta"
          className="hidden md:inline-flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-full shadow hover:bg-yellow-600 transition"
        >
          <PhoneCall className="w-4 h-4" /> Book a Delivery
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200"
          onClick={() => setOpen(o => o ? false : true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/95 backdrop-blur border-t border-gray-100"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3 text-gray-700">
              <a href="#features" onClick={closeMenu} className="py-2">Features</a>
              <a href="#process" onClick={closeMenu} className="py-2">How it works</a>
              <a href="#services" onClick={closeMenu} className="py-2">Services</a>
              <a href="#reviews" onClick={closeMenu} className="py-2">Reviews</a>
              <a
                href="#cta"
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-full shadow hover:bg-yellow-600 transition"
              >
                <PhoneCall className="w-4 h-4" /> Book a Delivery
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
