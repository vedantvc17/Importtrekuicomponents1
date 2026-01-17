import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const sliderContent = [
  {
    id: 1,
    title: 'Sahyadri Treks',
    subtitle: 'Weekend treks near Pune & Mumbai',
    url: 'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    title: 'Backpacking & Budget Tours',
    subtitle: 'Himachal, Rajasthan, Goa, South India',
    url: 'https://images.unsplash.com/photo-1709907153050-a668b4473c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hY2hhbCUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    title: 'Industrial Visits (Colleges)',
    subtitle: 'Educational & corporate exposure visits',
    url: 'https://images.unsplash.com/photo-1663162550938-60f70fab5d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudHMlMjBncm91cHxlbnwxfHx8fDE3NjcyOTEwOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    title: 'All Campsites',
    subtitle: 'Pawna, Alibag, Matheran, Jaisalmer, Manali',
    url: 'https://images.unsplash.com/photo-1734076749900-7e304090008c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wc2l0ZSUyMHBhd25hJTIwbGFrZXxlbnwxfHx8fDE3NjcyOTM4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    title: 'Adventure Rentals',
    subtitle: 'Tents, Villas, Trekking Gear',
    url: 'https://images.unsplash.com/photo-1669028197230-5939b0a02b1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudHMlMjBuaWdodHxlbnwxfHx8fDE3NjcyOTM4ODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderContent.length);
    }, 3000); // Auto-change every 3 seconds

    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + sliderContent.length) % sliderContent.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderContent.length);
  };

  return (
    <div className="relative overflow-hidden h-[600px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${sliderContent[currentIndex].url})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
          </div>
          <div className="relative z-10 flex h-full items-center justify-center">
            <div className="mx-auto max-w-4xl px-4 text-center">
              <motion.div
                key={`content-${currentIndex}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h1 className="mb-3 sm:mb-4 text-white text-4xl sm:text-5xl md:text-6xl" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 600, letterSpacing: '-0.02em' }}>
                  Explore the Best Treks<br />& Budget Tours
                </h1>
                <p className="mb-6 sm:mb-8 text-lg sm:text-xl text-white/95 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                  Pune | Mumbai | Delhi | Bangalore | Goa
                </p>
                
                {/* Slide-specific subtitle */}
                <motion.p 
                  key={`subtitle-${currentIndex}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="mb-8 text-base sm:text-lg text-white/80 max-w-2xl mx-auto"
                >
                  {sliderContent[currentIndex].subtitle}
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <button className="rounded-lg bg-[#2d5f3f] px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-white hover:bg-[#244d33] transition-all shadow-lg w-full sm:w-auto">
                    View Upcoming Treks
                  </button>
                  <button className="rounded-lg bg-white/10 backdrop-blur-sm px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-white border-2 border-white/30 hover:bg-white/20 transition-all w-full sm:w-auto">
                    Contact on WhatsApp
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/20 backdrop-blur-sm p-3 text-white hover:bg-white/30 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="size-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/20 backdrop-blur-sm p-3 text-white hover:bg-white/30 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="size-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {sliderContent.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${ 
              index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
