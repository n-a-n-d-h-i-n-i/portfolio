import { useState, useEffect, useRef } from 'react';
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactLinks = [
    {
      icon: <Mail size={24} />,
      label: 'nandhininarayan2006@gmail.com',
      href: 'mailto:nandhininarayan2006@gmail.com',
    },
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nandhini-n-069365294/',
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      href: 'https://github.com/n-a-n-d-h-i-n-i',
    },
    {
      icon: <MapPin size={24} />,
      label: 'Chennai, India',
      href: '#',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen py-20 px-6 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a1f2e]/30 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold mb-4 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] mx-auto rounded-full shadow-[0_0_10px_#C77DFF]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <h3 className="text-3xl font-bold text-[#EDEDED] mb-6">Let's Connect</h3>

            {contactLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                className="flex items-center gap-4 p-4 bg-[#161b22] rounded-xl border border-[#30363d] hover:border-[#C77DFF] transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(199,125,255,0.3)] group"
              >
                <div className="p-3 bg-gradient-to-br from-[#C77DFF] to-[#FF66C4] rounded-lg shadow-[0_0_15px_rgba(199,125,255,0.4)]">
                  {link.icon}
                </div>
                <span className="text-[#EDEDED] group-hover:text-[#C77DFF] transition-colors duration-300">
                  {link.label}
                </span>
              </a>
            ))}
          </div>

          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-6 py-4 bg-[#161b22] border border-[#30363d] rounded-xl text-[#EDEDED] placeholder-[#EDEDED]/50 focus:border-[#C77DFF] focus:outline-none focus:shadow-[0_0_20px_rgba(199,125,255,0.3)] transition-all duration-300"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-6 py-4 bg-[#161b22] border border-[#30363d] rounded-xl text-[#EDEDED] placeholder-[#EDEDED]/50 focus:border-[#C77DFF] focus:outline-none focus:shadow-[0_0_20px_rgba(199,125,255,0.3)] transition-all duration-300"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  rows={5}
                  className="w-full px-6 py-4 bg-[#161b22] border border-[#30363d] rounded-xl text-[#EDEDED] placeholder-[#EDEDED]/50 focus:border-[#C77DFF] focus:outline-none focus:shadow-[0_0_20px_rgba(199,125,255,0.3)] transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] rounded-xl font-semibold text-white shadow-[0_0_20px_rgba(199,125,255,0.5)] hover:shadow-[0_0_30px_rgba(199,125,255,0.8)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                {isSubmitted ? (
                  'Message Sent!'
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
