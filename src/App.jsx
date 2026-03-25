import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BookingSection from "./components/BookingSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      {/* HOME */}
      <section id="home">
        <BookingSection />
      </section>

      {/* SERVICES (your green hero section) */}
      <section id="services">
        <HeroSection />
      </section>

      {/* ABOUT (temporary mapping to footer) */}
      <section id="about">
        <Footer />
      </section>

      {/* (optional future sections) */}
      <section id="telehealth"></section>
      <section id="referral"></section>
    </>
  );
}

export default App;