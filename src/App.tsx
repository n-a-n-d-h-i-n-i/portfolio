import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Internships from './components/Internships';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import ScrollIndicator from './components/ScrollIndicator';

function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#EDEDED] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Certificates />
      <Internships />
      <Contact />
      {isVisible && <BackToTop />}
      <ScrollIndicator />
    </div>
  );
}

export default App;
