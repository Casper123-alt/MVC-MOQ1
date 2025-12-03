
import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Menu,
  X,
  Layers,
  Maximize2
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
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Main Container */}
      <div className="w-full max-w-7xl aspect-video bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col relative border border-slate-700 ring-1 ring-white/10">
        
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 z-20 shrink-0">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-red-200">MV</div>
            <div className="flex flex-col">
              <span className="text-slate-900 text-sm font-bold tracking-tight">Deployment Package</span>
              <span className="text-slate-400 text-xs font-medium">Digital Transformation</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-slate-400 text-xs font-semibold bg-slate-50 px-3 py-1 rounded-full border border-slate-100">Dec 03, 2025</span>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-600 hover:text-red-600"
            >
              <Menu size={20} />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-hidden relative bg-slate-50/50">
           <SlideFactory slideIndex={currentSlide} />
        </main>

        {/* Footer / Controls */}
        <footer className="h-16 bg-white border-t border-slate-100 flex items-center justify-between px-8 shrink-0 z-20">
          <div className="flex items-center space-x-2 text-sm font-medium w-24">
            <span className="text-slate-900">{currentSlide.toString().padStart(2, '0')}</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">{TOTAL_SLIDES.toString().padStart(2, '0')}</span>
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 1}
              className={`p-3 rounded-full transition-all flex items-center justify-center ${
                currentSlide === 1 
                  ? 'text-slate-200 cursor-not-allowed' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-red-600'
              }`}
            >
              <ChevronLeft size={24} />
            </button>
            
            <div className="w-96 h-1 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-red-600 transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <button 
              onClick={nextSlide}
              disabled={currentSlide === TOTAL_SLIDES}
              className={`p-3 rounded-full transition-all flex items-center justify-center ${
                currentSlide === TOTAL_SLIDES
                  ? 'text-slate-200 cursor-not-allowed' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-red-600'
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="w-24 flex justify-end space-x-3 text-slate-400">
            <Layers size={18} className="hover:text-slate-600 cursor-pointer" />
            <Maximize2 size={18} className="hover:text-slate-600 cursor-pointer" />
          </div>
        </footer>

        {/* Slide Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-xl z-50 flex flex-col p-8 animate-in fade-in duration-200">
            <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Slide Navigation</h2>
                <p className="text-slate-500 text-sm mt-1">Jump to any section of the presentation</p>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 hover:text-red-600 transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-y-auto pb-4 custom-scrollbar">
              {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx + 1)}
                  className={`p-4 rounded-xl border text-left transition-all hover:-translate-y-1 hover:shadow-md group ${
                    currentSlide === idx + 1 
                      ? 'border-red-500 bg-red-50 ring-1 ring-red-500' 
                      : 'border-slate-200 hover:border-red-200 bg-white'
                  }`}
                >
                  <span className={`block text-xs font-bold mb-2 ${currentSlide === idx + 1 ? 'text-red-600' : 'text-slate-400 group-hover:text-red-400'}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="block text-sm font-semibold text-slate-900 line-clamp-2 leading-tight group-hover:text-red-700">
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
