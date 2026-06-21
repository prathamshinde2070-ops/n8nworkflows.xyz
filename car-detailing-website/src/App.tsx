import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Modifications from "./components/Modifications";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-ink">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Modifications />
      <Process />
      <Gallery />
      <Pricing />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  );
}

export default App;
