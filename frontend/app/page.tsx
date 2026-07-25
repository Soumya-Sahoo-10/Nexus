import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";
import Hero from "../components/Hero";
import FeatureSection from "../components/FeatureSection";
export default function Home() {
  return (
    <main className="p-10">
      <Navbar />
      <Hero />
      <hr />
      <FeatureSection />
      <Footer />
    </main>
  );
}
