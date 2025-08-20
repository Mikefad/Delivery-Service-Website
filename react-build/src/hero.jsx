// components/Hero.jsx
import { motion } from "framer-motion";
import heroImage from "./assets/Screenshot (184).png";

export function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen lg:min-h-[90vh]
        flex flex-col lg:flex-row
        items-center
        justify-center lg:justify-between
        px-6
        py-0 lg:py-16
        max-w-7xl mx-auto
        overflow-hidden
      "
    >
      {/* Full-bleed background for md & smaller */}
      <div className="absolute inset-0 lg:hidden z-0">
        <img src={heroImage} alt="Delivery Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* TEXT — vertically centered on small/medium */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full lg:w-1/2 text-center lg:text-left text-white lg:text-gray-900"
      >
        <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
          Fast. Reliable. Local <span className="text-yellow-400 lg:text-yellow-500">Delivery</span>
        </h1>
        <p className="text-lg mt-4 max-w-xl mx-auto lg:mx-0">
          SwiftDrop brings everything you need — from groceries to gadgets — right to your doorstep in Rahim Yar Khan.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-6 bg-yellow-500 text-white px-6 py-3 rounded-full shadow hover:bg-yellow-600 transition"
        >
          Book Now
        </motion.button>
      </motion.div>

      {/* Desktop image stays exactly the same on lg+ */}
      <motion.div
        className="hidden lg:block w-1/2 z-10"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src={heroImage}
          alt="Delivery Hero"
          className="w-full h-full object-cover rounded-xl shadow-md"
        />
      </motion.div>
    </section>
  );
}

export default Hero;
