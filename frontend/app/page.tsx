import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import FeatureSection from "../components/FeatureSection";
export default async function Home() {
  const response = await fetch("http://localhost:3000/api/hello", {
    cache: "no-store",
  });
  const data = await response.json();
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
