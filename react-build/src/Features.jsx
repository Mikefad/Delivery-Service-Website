// components/Features.jsx
import { MapPin, Timer, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: MapPin,
    title: "Hyper-Local",
    desc: "We know every street of Rahim Yar Khan. Fast pickups, faster drops.",
  },
  {
    icon: Timer,
    title: "Speed Obsessed",
    desc: "60 minutes or less — that's our promise.",
  },
  {
    icon: ShieldCheck,
    title: "Trustworthy",
    desc: "Background-checked drivers. Tamper-proof handling.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          What Makes <span className="text-yellow-500">SwiftDrop</span> Different?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
              >
                <div className="mb-4 flex justify-center">
                  <Icon className="text-yellow-500 w-10 h-10" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 mt-2">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
