import { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink, Image } from 'lucide-react';

const Projects = () => {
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

  const projects = [
    {
      title: 'CAPTCHA Verification Web App',
      description: 'Designed a multi-type CAPTCHA (Text, Math, Image, Shape, Emoji) to prevent bot access.',
      outcome: 'Successful verification unlocks a simulated Netflix-style homepage.',
      techStack: 'HTML, CSS, JavaScript',
      github: 'https://github.com/n-a-n-d-h-i-n-i/captcha-verification',
      screenshots: 'https://drive.google.com/drive/folders/1aLlnLrtYrUuFNgPXsw8rNNv2EJWIIUn8?usp=sharing',
    },
    {
      title: 'Salary Estimation App',
      description: 'Built a KNN-based ML model to estimate salaries from role, skills, and experience.',
      outcome: 'Enhanced HR decision-making through interpretable predictions.',
      techStack: 'Python, NumPy, Pandas, Scikit-learn',
      github: 'https://github.com/n-a-n-d-h-i-n-i/salary-estimation',
      screenshots: 'https://drive.google.com/drive/folders/1hb61Xs6y8FD5TeJ11TSVK9FVcdqFPBNf?usp=sharing',
    },
    {
      title: 'LearnPulse',
      description: 'Developed a mental wellness app on Oracle APEX integrating chatbot, sentiment analysis, and live emotion detection.',
      outcome: 'Provided students with personalized mental health insights.',
      techStack: 'Oracle APEX, AI APIs, Python',
      screenshots: 'https://drive.google.com/drive/folders/1bma06JZxx7FUvJEjJRHYx0llLjEVkiFX?usp=sharing',
    },
    {
      title: 'MindMaze – Interactive Mental Health Platform',
      description: 'Gamified mental health awareness through interactive storytelling. Users make choices, earn empathy XP, and unlock new content.',
      outcome: 'Improved mental health literacy and empathy among users.',
      techStack: 'React, JavaScript',
      live: 'https://mindmazenew.netlify.app/',
    },
  ];

  return (
    <section
      id="projects"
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
              Projects
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] mx-auto rounded-full shadow-[0_0_10px_#C77DFF]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group bg-[#161b22] rounded-2xl p-8 border border-[#30363d] hover:border-[#C77DFF] transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_40px_rgba(199,125,255,0.3)] perspective-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="relative">
                <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] bg-clip-text text-transparent">
                  {project.title}
                </h3>

                <p className="text-[#EDEDED]/80 mb-3 leading-relaxed">
                  <span className="font-semibold text-[#C77DFF]">Description:</span> {project.description}
                </p>

                <p className="text-[#EDEDED]/80 mb-3 leading-relaxed">
                  <span className="font-semibold text-[#C77DFF]">Outcome:</span> {project.outcome}
                </p>

                <p className="text-[#EDEDED]/80 mb-6">
                  <span className="font-semibold text-[#C77DFF]">Tech Stack:</span> {project.techStack}
                </p>

                <div className="flex flex-wrap gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#C77DFF]/20 to-[#FF66C4]/20 border border-[#C77DFF] rounded-lg hover:bg-gradient-to-r hover:from-[#C77DFF] hover:to-[#FF66C4] transition-all duration-300 shadow-[0_0_10px_rgba(199,125,255,0.3)]"
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#C77DFF]/20 to-[#FF66C4]/20 border border-[#C77DFF] rounded-lg hover:bg-gradient-to-r hover:from-[#C77DFF] hover:to-[#FF66C4] transition-all duration-300 shadow-[0_0_10px_rgba(199,125,255,0.3)]"
                    >
                      <ExternalLink size={18} />
                      Live Project
                    </a>
                  )}

                  {project.screenshots && (
                    <a
                      href={project.screenshots}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#C77DFF]/20 to-[#FF66C4]/20 border border-[#C77DFF] rounded-lg hover:bg-gradient-to-r hover:from-[#C77DFF] hover:to-[#FF66C4] transition-all duration-300 shadow-[0_0_10px_rgba(199,125,255,0.3)]"
                    >
                      <Image size={18} />
                      Screenshots
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
