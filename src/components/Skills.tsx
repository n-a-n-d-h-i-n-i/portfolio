import { useEffect, useRef, useState } from 'react';
import { Code, Wrench, Lightbulb } from 'lucide-react';

const Skills = () => {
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

  const skillCategories = [
    {
      icon: <Code size={40} />,
      title: 'Programming Languages',
      skills: ['C', 'C++', 'Python', 'JavaScript'],
      color: 'from-[#C77DFF] to-[#E76FF0]',
    },
    {
      icon: <Wrench size={40} />,
      title: 'Tools & Technologies',
      skills: ['Git', 'Power BI', 'TensorFlow', 'Oracle APEX', 'HTML', 'CSS', 'Node.js', 'Express'],
      color: 'from-[#E76FF0] to-[#FF66C4]',
    },
    {
      icon: <Lightbulb size={40} />,
      title: 'Domains of Interest',
      skills: ['Machine Learning', 'Full-Stack Development', 'Data Analytics', 'AI Research'],
      color: 'from-[#FF66C4] to-[#C77DFF]',
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative"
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
              Technical Skills
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] mx-auto rounded-full shadow-[0_0_10px_#C77DFF]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-[#161b22] rounded-2xl p-8 border border-[#30363d] hover:border-[#C77DFF] transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(199,125,255,0.3)] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className={`inline-block p-4 rounded-xl bg-gradient-to-br ${category.color} mb-6 shadow-[0_0_20px_rgba(199,125,255,0.4)]`}>
                {category.icon}
              </div>

              <h3 className="text-2xl font-bold mb-6 text-[#EDEDED]">{category.title}</h3>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="text-[#EDEDED]/90">{skill}</span>
                    </div>
                    <div className="h-2 bg-[#0D1117] rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(199,125,255,0.5)]`}
                        style={{
                          width: isVisible ? '85%' : '0%',
                          transitionDelay: `${(index * 200) + (skillIndex * 100)}ms`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
