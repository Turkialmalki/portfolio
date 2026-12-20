import PortfolioFonts from "@/portfolio/PortfolioFonts";
import SiteChrome from "@/portfolio/SiteChrome";
import Hero from "@/portfolio/Hero";
import Journey from "@/portfolio/Journey";
import Toolkit from "@/portfolio/Toolkit";
import Mentoring from "@/portfolio/Mentoring";
import Life from "@/portfolio/Life";
import Footer from "@/portfolio/Footer";

export default function Home() {
  return (
    <>
      <PortfolioFonts />
      <SiteChrome />
      <main>
        <Hero />
        <Journey />
        <Toolkit />
        <Mentoring />
        <Life />
      </main>
      <Footer />
    </>
  );
}