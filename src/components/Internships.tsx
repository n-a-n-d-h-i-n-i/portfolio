import { useEffect, useRef, useState } from 'react';
import { Briefcase, ExternalLink } from 'lucide-react';

const Internships = () => {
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

  const internships = [
    {
      title: 'Machine Learning Intern',
      company: 'Novitech R&D Pvt Ltd',
      period: 'Jan–Feb 2025',
      description: 'Developed and trained ML models for predictive analytics using structured datasets.',
      link: 'https://drive.google.com/file/d/1wxZMV6bJuP73xZcI7sxHiVv4HcoDbuoj/view?usp=sharing',
      gradient: 'from-[#C77DFF] to-[#E76FF0]',
    },
    {
      title: 'Data Science Intern',
      company: 'Zidio Development',
      period: 'Apr–Jul 2025',
      description: 'Applied regression, classification, and clustering models for business insights.',
      link: 'https://drive.google.com/file/d/1OdvscgQ9PFM_wB8ClMupKT9YS4gt0VMq/view?usp=sharing',
      gradient: 'from-[#E76FF0] to-[#FF66C4]',
    },
    {
      title: 'Data Analytics Intern',
      company: 'VLOG Innovations LLP',
      period: 'Jun–Jul 2025',
      description: 'Built Power BI dashboards analyzing Walmart sales trends.',
      link: 'https://drive.google.com/file/d/1wZMxIrudAc2bKk_-2hbHtIufMXjyUhQC/view?usp=sharing',
      gradient: 'from-[#FF66C4] to-[#C77DFF]',
    },
  ];

  return (
    <section
      id="internships"
      ref={sectionRef}
      className="min-h-screen py-20 px-6 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1f2e]/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] bg-clip-text text-transparent">
              Internships
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] mx-auto rounded-full shadow-[0_0_10px_#C77DFF]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {internships.map((internship, index) => (
            <div
              key={index}
              className={`group bg-[#161b22] rounded-2xl p-8 border border-[#30363d] hover:border-[#C77DFF] transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_40px_rgba(199,125,255,0.3)] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`inline-block p-4 bg-gradient-to-br ${internship.gradient} rounded-xl mb-6 shadow-[0_0_20px_rgba(199,125,255,0.4)]`}>
                <Briefcase size={32} />
              </div>

              <h3 className="text-2xl font-bold text-[#EDEDED] mb-2">
                {internship.title}
              </h3>

              <p className="text-[#C77DFF] font-semibold mb-1">
                {internship.company}
              </p>

              <p className="text-[#EDEDED]/60 text-sm mb-4">
                {internship.period}
              </p>

              <p className="text-[#EDEDED]/80 mb-6 leading-relaxed">
                {internship.description}
              </p>

              <a
                href={internship.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C77DFF] hover:text-[#FF66C4] transition-colors duration-300 font-semibold group"
              >
                View Certificate
                <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;
