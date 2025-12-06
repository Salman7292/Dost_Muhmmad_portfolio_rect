import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ background: '#350018' }}
    >
      <div className="container mx-auto px-4 sm:px-6 z-10">
        <div className="max-w-4xl mx-auto text-center text-white animate-fade-in">
          {/* Profile Image */}
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 sm:mb-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border-2 border-white shadow-lg">
            <img
              src="https://raw.githubusercontent.com/Salman7292/Dost_Muhmmad_portfolio/refs/heads/main/12.png"
              alt="Dost Muhammad"
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover"
              loading="eager"
              width={128}
              height={128}
            />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Dost Muhammad
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 text-slate-100">
            AI Researcher | PhD Scholar | Explainable AI (XAI) Specialist
          </p>

          <p className="text-base sm:text-lg mb-6 sm:mb-8 text-slate-200 max-w-2xl mx-auto">
            Researcher @ ADAPT Centre, CRT-AI, University of Galway
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Link
              to="/publications"
              className="bg-white/20 hover:bg-white/30 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-colors backdrop-blur-sm border border-white/20 inline-block text-center"
            >
              View Publications
            </Link>
            <Link
              to="/research"
              className="bg-white/20 hover:bg-white/30 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-colors backdrop-blur-sm border border-white/20 inline-block text-center"
            >
              Research Focus
            </Link>
            <Link
              to="/contact"
              className="bg-white text-primary-500 hover:bg-gray-50 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-colors inline-block text-center"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;