import { useEffect, useState } from 'react';

const ScrollIndicator = () => {
  const [activeSection, setActiveSection] = useState(0);
  const sections = ['home', 'skills', 'projects', 'certificates', 'internships', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const element = document.getElementById(sections[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col gap-4">
        {sections.map((section, index) => (
          <button
            key={section}
            onClick={() => scrollToSection(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === index
                ? 'bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] shadow-[0_0_10px_rgba(199,125,255,0.8)] scale-150'
                : 'bg-[#30363d] hover:bg-[#C77DFF]'
            }`}
            aria-label={`Scroll to ${section}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ScrollIndicator;
