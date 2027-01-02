import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b090f] font-sans text-white">
      <div
        className="auth-bg-pan fixed inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/auth-bg-warm.png')" }}
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="auth-layer-one absolute left-[-10%] top-[-20%] h-[80%] w-[80%] rounded-full bg-amber-500/10 blur-[140px]" />
        <div className="auth-layer-two absolute bottom-[-10%] right-[-10%] h-[70%] w-[70%] rounded-full bg-orange-500/5 blur-[160px]" />
      </div>

      <div className="auth-noise pointer-events-none fixed inset-0 z-[1]" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <HowItWorks />
        <Features />
        <WhyChooseUs />
        <FinalCTA />
        <Footer />
      </div>
    </main>
  );
}