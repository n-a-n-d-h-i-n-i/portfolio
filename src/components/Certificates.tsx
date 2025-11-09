import { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';

const Certificates = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const certificates = [
    {
      title: 'NPTEL – Learning Analytics Tools',
      subtitle: 'Top 2% Performer, 2024',
      description: 'Learned to apply analytics and data visualization using R and Tableau.',
      link: 'https://drive.google.com/file/d/1ZDffs6QdCgch-YW34AuDMoBjokZcVyD7/view?usp=sharing',
    },
    {
      title: 'Infosys Springboard – C++ Programming',
      subtitle: '2024',
      description: 'Learned OOP concepts, data structures, and logical problem solving in C++.',
      link: 'https://drive.google.com/file/d/1vaLklFCU7bKf85adsEnmCkGoLAlFvIZ1/view?usp=sharing',
    },
    {
      title: 'Infosys Springboard – HTML Fundamentals',
      subtitle: '2024',
      description: 'Gained solid understanding of semantic HTML tags and layout structuring.',
      link: 'https://drive.google.com/file/d/1PJGP359Yt5Qj-wFeaDcN9PXBzeCNwSrH/view?usp=sharing',
    },
    {
      title: 'Infosys Springboard – CSS Fundamentals',
      subtitle: '2024',
      description: 'Learned styling, animations, and responsiveness using CSS.',
      link: 'https://drive.google.com/file/d/15b5aK_Zv35rI2XgLc_DEBz9fnHvuOY5d/view?usp=sharing',
    },
  ];

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="min-h-screen py-20 px-6 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1f2e]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] bg-clip-text text-transparent">
              Course Certificates
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] mx-auto rounded-full shadow-[0_0_10px_#C77DFF]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className={`group bg-[#161b22] rounded-2xl p-6 border border-[#30363d] hover:border-[#C77DFF] transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(199,125,255,0.3)] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[#C77DFF] to-[#FF66C4] rounded-xl shadow-[0_0_20px_rgba(199,125,255,0.4)] flex-shrink-0">
                  <Award size={28} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#EDEDED] mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-[#C77DFF] text-sm mb-3">{cert.subtitle}</p>
                  <p className="text-[#EDEDED]/70 text-sm mb-4 leading-relaxed">
                    {cert.description}
                  </p>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#C77DFF] hover:text-[#FF66C4] transition-colors duration-300 text-sm font-semibold group"
                  >
                    View Certificate
                    <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
