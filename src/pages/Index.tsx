import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FigmaWorkSection } from "@/components/FigmaWorkSection";
import { LogosSection } from "@/components/LogosSection";
import { WordPressSection } from "@/components/WordPressSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FigmaWorkSection />
      <LogosSection />
      <WordPressSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
