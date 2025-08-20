// components/Homepage.jsx
import Navbar from "./Navbar";
import Hero from "./hero";
import Features from "./Features";
import About from "./About";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

export default function Homepage() {
  return (
    <main className="font-sans bg-white text-gray-800">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Testimonials />
      <Footer />
    </main>
  );
}
