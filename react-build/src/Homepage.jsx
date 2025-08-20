// src/components/Homepage.jsx
import Navbar from "./Navbar";
import { Hero } from "./hero";
import { Features } from "./Features";
import { Process } from "./Process";
import { Stats } from "./Stats";
import { About } from "./About";
import { Testimonials } from "./Testimonials";
import { CTA } from "./CTA";
import { Footer } from "./Footer";

function Homepage() {
  return (
    <main className="font-sans text-gray-800 bg-white">
      <Navbar />
      <Hero />
      <Features />
      <Process />
      <Stats />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}

export default Homepage;      // ✅ default export
