import Hero from "../components/landing/Hero";
import About from "../components/landing/About";
import Value from "../components/landing/Value";
import Demo from "../components/landing/Demo";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <section className="w-full overflow-hidden">
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="value">
        <Value />
      </div>
      <div id="demo">
        <Demo />
      </div>
      <div id="cta">
        <CTA />
      </div>
      <div id="footer">
        <Footer />
      </div>
    </section>
  );
}