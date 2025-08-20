// components/Hero.jsx
import { motion } from "framer-motion";
import heroImage from "./assets/Screenshot (184).png"; // Optional if you want a visual

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-6 py-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="md:w-1/2 text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Fast. Reliable. Local <span className="text-yellow-500">Delivery</span>
        </h1>
        <p className="text-gray-600 text-lg mt-4">
          SwiftDrop brings everything you need — from groceries to gadgets — right to your doorstep in Rahim Yar Khan.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-6 bg-yellow-500 text-white px-6 py-3 rounded-full shadow hover:bg-yellow-600 transition"
        >
          Book Now
        </motion.button>
      </motion.div>

      <motion.div
        className="hidden md:block w-1/2"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={heroImage} alt="Delivery" className="w-full h-auto" />
      </motion.div>
    </section>
  );
}
