import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(199, 125, 255, ${particle.opacity})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="relative z-10 text-center px-6 animate-fade-in">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-[#C77DFF] via-[#E76FF0] to-[#FF66C4] bg-clip-text text-transparent animate-glow">
          Hi, I'm Nandhini N
        </h1>
        <h2 className="text-2xl md:text-4xl text-[#EDEDED] mb-8 font-light">
          Emerging ML & Full-Stack Developer
        </h2>

        <p className="max-w-3xl mx-auto text-lg md:text-xl text-[#EDEDED]/80 mb-12 leading-relaxed">
          I'm a Computer Science undergraduate at Easwari Engineering College (2023–2027) passionate about leveraging Artificial Intelligence and Full-Stack Development to build impactful digital experiences. My journey blends creativity with technology — from data-driven machine learning to intuitive UI design. I enjoy building, experimenting, and learning continuously.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="https://drive.google.com/file/d/1C3JfnWizv6-qOabNUn_0x0VDjozmHcAH/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] rounded-full font-semibold text-white shadow-[0_0_20px_rgba(199,125,255,0.5)] hover:shadow-[0_0_30px_rgba(199,125,255,0.8)] transition-all duration-300 transform hover:scale-105"
          >
            View Resume
          </a>
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-4 border-2 border-[#C77DFF] rounded-full font-semibold text-[#C77DFF] hover:bg-[#C77DFF] hover:text-white shadow-[0_0_20px_rgba(199,125,255,0.3)] hover:shadow-[0_0_30px_rgba(199,125,255,0.6)] transition-all duration-300 transform hover:scale-105"
          >
            Explore Projects
          </button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('skills')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="text-[#C77DFF]" size={32} />
      </button>
    </section>
  );
};

export default Hero;
