import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ResultsMatrix from '../components/landing/ResultsMatrix';
import ContactSection from '../components/landing/ContactSection';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      <HeroSection
       />
      <ResultsMatrix />
      <ContactSection />
      <Footer />
    </div>
  );
}