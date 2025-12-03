import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Menu,
  X,
  Layers
} from 'lucide-react';
import { SlideFactory, TOTAL_SLIDES } from './components/Slides';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextSlide = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES) {
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 1) {
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
    setIsMenuOpen(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const progress = (currentSlide / TOTAL_SLIDES) * 100;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Main Container */}
      <div className="w-full max-w-7xl aspect-video bg-white shadow-2xl rounded-xl overflow-hidden flex flex-col relative border border-gray-200">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 z-20 shrink-0">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center text-white font-bold text-lg">MV</div>
            <div className="h-6 w-px bg-gray-300"></div>
            <span className="text-gray-600 text-lg font-semibold uppercase tracking-wider">Deployment Package</span>
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-gray-500 text-base font-medium">Dec 03, 2025</span>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Menu size={28} className="text-gray-700" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-hidden relative bg-white">
           <SlideFactory slideIndex={currentSlide} />
        </main>

        {/* Footer / Controls */}
        <footer className="h-20 bg-gray-50 border-t border-gray-200 flex items-center justify-between px-8 shrink-0 z-20">
          <div className="flex items-center space-x-2 text-base text-gray-500 font-medium">
            <span className="font-bold text-gray-900">{currentSlide}</span>
            <span className="text-gray-300">/</span>
            <span>{TOTAL_SLIDES}</span>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 1}
              className={`p-3 rounded-full transition-all ${
                currentSlide === 1 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-800 hover:bg-white hover:shadow-lg'
              }`}
            >
              <ChevronLeft size={32} />
            </button>
            
            <div className="w-96 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-600 to-red-500 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <button 
              onClick={nextSlide}
              disabled={currentSlide === TOTAL_SLIDES}
              className={`p-3 rounded-full transition-all ${
                currentSlide === TOTAL_SLIDES
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-800 hover:bg-white hover:shadow-lg'
              }`}
            >
              <ChevronRight size={32} />
            </button>
          </div>

          <div className="w-24 flex justify-end text-gray-400">
            <Layers size={24} />
          </div>
        </footer>

        {/* Slide Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-50 flex flex-col p-8 animate-in fade-in duration-200">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Slide Navigation</h2>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-3 hover:bg-gray-100 rounded-full"
              >
                <X size={32} />
              </button>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 overflow-y-auto pb-4">
              {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx + 1)}
                  className={`p-6 rounded-xl border text-left transition-all hover:shadow-xl ${
                    currentSlide === idx + 1 
                      ? 'border-red-500 bg-red-50 ring-2 ring-red-500' 
                      : 'border-gray-200 hover:border-red-300 bg-white'
                  }`}
                >
                  <span className="block text-sm font-bold text-gray-400 mb-2">Slide {idx + 1}</span>
                  <span className="block text-lg font-semibold text-gray-900 line-clamp-2 leading-tight">
                    {getSlideTitle(idx + 1)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const getSlideTitle = (index: number): string => {
  const titles = [
    "Title Slide",
    "Problem Statement",
    "Client Persona (JTBD)",
    "Opportunity",
    "Market Segmentation",
    "Strategic Deployment Options",
    "Prototype & Feasibility",
    "6-Month Rollout Plan",
    "KPI Dashboard",
    "Industry Benchmarks & Evidence",
    "Evidence & Validation",
    "Business Impact & ROI",
    "Scaling & Governance",
    "Frameworks Used",
    "Process Improvement",
    "Conclusion & Call to Action",
    "References"
  ];
  return titles[index - 1] || "Slide";
};

export default App;