import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-[#C77DFF] to-[#FF66C4] rounded-full shadow-[0_0_20px_rgba(199,125,255,0.5)] hover:shadow-[0_0_30px_rgba(199,125,255,0.8)] transition-all duration-300 transform hover:scale-110 z-50 animate-bounce-slow"
      aria-label="Back to top"
    >
      <ArrowUp size={24} className="text-white" />
    </button>
  );
};

export default BackToTop;
