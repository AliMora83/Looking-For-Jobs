import Starfield from "@/components/Starfield";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import HowItWorks from "@/components/HowItWorks";
import TopPicks from "@/components/TopPicks";
import About from "@/components/About";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-bg text-brandtext overflow-x-hidden">
      <a href="#main" className="skip-link">Skip to main content</a>
      <Starfield />
      <div className="relative z-10">
        <Navbar />
        <main id="main">
          <Hero />
          <StatsBar />
          <HowItWorks />
          <TopPicks />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
