import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import AboutUs from "@/components/landing/AboutUs";
import Features from "@/components/landing/Features";
import DemoVideo from "@/components/landing/DemoVideo";
import Reviews from "@/components/landing/Reviews";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="w-full">
        <Hero />
        <AboutUs />
        <Features />
        <DemoVideo />
        {/* <Reviews /> */}
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
