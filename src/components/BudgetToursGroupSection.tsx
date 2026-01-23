import { Users, Calendar, Shield, ArrowRight, Download, Check, ChevronLeft, ChevronRight, Star, MapPin, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

interface BudgetTour {
  id: string;
  destination: string;
  images: string[];
  groupSize: string;
  duration: string;
  price: number;
  originalPrice: number;
  highlights: string[];
  targetAudience: string[];
  difficulty: string;
  elevation: string;
  endurance: string;
}

interface BudgetToursGroupSectionProps {
  onBookNow?: (tourId: string) => void;
}

const budgetTours: BudgetTour[] = [
  {
    id: 'manali-group-tour',
    destination: 'Manali Adventure Trek',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop'
    ],
    groupSize: 'Min 20 people',
    duration: '4D/3N',
    price: 5999,
    originalPrice: 8499,
    difficulty: 'Medium',
    elevation: '1646m',
    endurance: 'Medium to High',
    highlights: [
      'Solang Valley adventure',
      'Rohtang Pass excursion',
      'Local sightseeing',
      'Accommodation included',
      'All meals provided',
      'Transport from Pune/Mumbai',
    ],
    targetAudience: ['Schools', 'Colleges', 'Corporate Groups'],
  },
  {
    id: 'rajasthan-group-tour',
    destination: 'Rajasthan Heritage Tour',
    images: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=2070&auto=format&fit=crop'
    ],
    groupSize: 'Min 20 people',
    duration: '5D/4N',
    price: 7999,
    originalPrice: 10999,
    difficulty: 'Easy',
    elevation: '300m',
    endurance: 'Low to Medium',
    highlights: [
      'Jaipur-Udaipur-Jaisalmer',
      'Heritage forts & palaces',
      'Desert safari experience',
      'Cultural performances',
      'All meals & stay',
      'Educational guided tours',
    ],
    targetAudience: ['Schools', 'Colleges', 'Corporate Teams'],
  },
  {
    id: 'kerala-group-tour',
    destination: 'Kerala Backwaters Experience',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618673795464-9197c86e8e76?q=80&w=2070&auto=format&fit=crop'
    ],
    groupSize: 'Min 20 people',
    duration: '5D/4N',
    price: 8499,
    originalPrice: 11999,
    difficulty: 'Easy',
    elevation: '100m',
    endurance: 'Low',
    highlights: [
      'Munnar tea gardens',
      'Alleppey houseboat stay',
      'Thekkady wildlife',
      'Backwaters experience',
      'All inclusive package',
      'Cultural immersion',
    ],
    targetAudience: ['Schools', 'Colleges', 'Family Groups'],
  },
  {
    id: 'ladakh-group-tour',
    destination: 'Ladakh Mountain Expedition',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop'
    ],
    groupSize: 'Min 15 people',
    duration: '6D/5N',
    price: 12999,
    originalPrice: 16999,
    difficulty: 'Hard',
    elevation: '3500m',
    endurance: 'High',
    highlights: [
      'Pangong Lake visit',
      'Nubra Valley exploration',
      'Monastery tours',
      'Acclimatization support',
      'All meals & camping',
      'Professional guides',
    ],
    targetAudience: ['Adventure Clubs', 'Colleges', 'Corporate Groups'],
  },
];

export default function BudgetToursGroupSection({ onBookNow }: BudgetToursGroupSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: string]: number }>({});
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
    const initialIndices: { [key: string]: number } = {};
    budgetTours.forEach(tour => {
      initialIndices[tour.id] = 0;
    });
    setCurrentImageIndex(initialIndices);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => {
        const newIndices = { ...prev };
        budgetTours.forEach(tour => {
          newIndices[tour.id] = (prev[tour.id] + 1) % tour.images.length;
        });
        return newIndices;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextImage = (tourId: string, imagesLength: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [tourId]: (prev[tourId] + 1) % imagesLength
    }));
  };

  const prevImage = (tourId: string, imagesLength: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [tourId]: (prev[tourId] - 1 + imagesLength) % imagesLength
    }));
  };

  const handleBookNow = (tourId: string) => {
    if (onBookNow) {
      onBookNow(tourId);
    } else {
      alert(`Booking tour: ${tourId}`);
    }
  };

  const handleDownloadItinerary = (tourId: string) => {
    alert(`Downloading itinerary for: ${tourId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, rgba(45, 95, 63, 0.4) 0%, transparent 50%),
                           radial-gradient(circle at 70% 80%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)`,
          animation: 'pulse 8s ease-in-out infinite'
        }}></div>
      </div>

      <section className="relative px-4 sm:px-6 lg:px-8 py-12 sm:py-20 mx-auto max-w-7xl">
        {/* Header */}
        <div className={`mb-12 text-center transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2d5f3f] to-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4 shadow-lg">
            <Star className="size-4 fill-white" />
            Budget-Friendly Tours
          </div>
          <h2 className="mb-4 text-4xl sm:text-5xl font-bold bg-gradient-to-r from-[#2d5f3f] via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Group Tours for Everyone
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Safe, affordable and educational tours with custom itineraries, trained coordinators, and PAN-India destinations.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4 mb-12">
          {[
            { icon: Shield, title: 'Safety First', desc: 'Certified leaders & first-aid', color: 'from-green-100 to-green-200', iconColor: 'text-green-600' },
            { icon: Users, title: 'Group Friendly', desc: 'Special rates for groups', color: 'from-blue-100 to-blue-200', iconColor: 'text-blue-600' },
            { icon: Calendar, title: 'Custom Planning', desc: 'Tailored itineraries', color: 'from-orange-100 to-orange-200', iconColor: 'text-orange-600' },
            { icon: Star, title: 'Educational', desc: 'Learning-oriented programs', color: 'from-purple-100 to-purple-200', iconColor: 'text-purple-600' }
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-lg text-center group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              style={{
                animation: 'fadeInUp 0.6s ease-out',
                animationDelay: `${idx * 0.1}s`,
                animationFillMode: 'both'
              }}
            >
              <div className={`mb-4 size-16 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-md`}>
                <feature.icon className={`size-8 ${feature.iconColor}`} />
              </div>
              <h3 className="text-gray-900 mb-2 text-sm sm:text-base font-bold">{feature.title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Tour Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {budgetTours.map((tour, index) => (
            <div
              key={tour.id}
              onMouseEnter={() => setHoveredCard(tour.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-white rounded-3xl shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
              style={{
                animation: 'fadeInUp 0.6s ease-out',
                animationDelay: `${index * 0.15}s`,
                animationFillMode: 'both'
              }}
            >
              {/* Image Slider */}
              <div className="relative h-72 overflow-hidden group">
                {tour.images.map((image, imgIdx) => (
                  <img
                    key={imgIdx}
                    src={image}
                    alt={`${tour.destination} ${imgIdx + 1}`}
                    className={`absolute w-full h-full object-cover transition-all duration-700 ${
                      currentImageIndex[tour.id] === imgIdx 
                        ? 'opacity-100 scale-100' 
                        : 'opacity-0 scale-110'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Navigation Arrows */}
                <button
                  onClick={() => prevImage(tour.id, tour.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/40 p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft className="size-5 text-white" />
                </button>
                <button
                  onClick={() => nextImage(tour.id, tour.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/40 p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight className="size-5 text-white" />
                </button>

                {/* Image Indicators */}
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
                  {tour.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(prev => ({ ...prev, [tour.id]: idx }))}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentImageIndex[tour.id] === idx 
                          ? 'w-8 bg-white' 
                          : 'w-1.5 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>

                {/* Budget Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <Star className="size-3.5 fill-white" />
                    Budget-Friendly
                  </span>
                </div>

                {/* Destination Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-2xl sm:text-3xl font-bold mb-3 drop-shadow-2xl">{tour.destination}</h3>
                  <div className="flex items-center gap-4 text-white text-sm">
                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <Users className="size-4" />
                      <span className="font-medium">{tour.groupSize}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <Calendar className="size-4" />
                      <span className="font-medium">{tour.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Trek Info */}
                <div className="grid grid-cols-3 gap-3 mb-5 p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Difficulty</p>
                    <p className="font-bold text-sm text-gray-800">{tour.difficulty}</p>
                  </div>
                  <div className="text-center border-x border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Elevation</p>
                    <p className="font-bold text-sm text-gray-800">{tour.elevation}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Endurance</p>
                    <p className="font-bold text-sm text-gray-800">{tour.endurance}</p>
                  </div>
                </div>

                {/* Price with Original Price */}
                <div className="mb-5 pb-5 border-b border-gray-200">
                  <p className="text-xs text-gray-500 mb-1 flex items-center gap-2">
                    Starting from
                    <span className="text-gray-400 line-through">₹{tour.originalPrice.toLocaleString('en-IN')}</span>
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold bg-gradient-to-r from-[#2d5f3f] to-blue-600 bg-clip-text text-transparent">
                      ₹{tour.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-gray-500 text-sm">per person</span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <Check className="size-3" />
                    Save ₹{(tour.originalPrice - tour.price).toLocaleString('en-IN')}
                  </div>
                </div>

                {/* Perfect For */}
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-2 font-semibold flex items-center gap-2">
                    <Users className="size-4 text-blue-600" />
                    Perfect for:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tour.targetAudience.map((audience, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1.5 rounded-full font-medium border border-blue-100 hover:scale-105 transition-transform"
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <p className="text-xs text-gray-600 mb-3 font-semibold">Highlights:</p>
                  <ul className="space-y-2">
                    {tour.highlights.slice(0, 4).map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 group cursor-default">
                        <Check className="size-4 text-green-600 flex-shrink-0 mt-0.5 transition-transform group-hover:scale-125" />
                        <span className="text-xs group-hover:text-[#2d5f3f] transition-colors">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => handleBookNow(tour.id)}
                    className="group w-full rounded-xl bg-gradient-to-r from-[#2d5f3f] via-blue-600 to-[#2d5f3f] bg-size-200 bg-pos-0 hover:bg-pos-100 px-6 py-4 text-base font-bold text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-500 transform hover:scale-[1.02] relative overflow-hidden"
                    style={{ backgroundSize: '200% 100%' }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <Check className="size-5" />
                      Book Now
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  </button>

                  <button
                    onClick={() => handleDownloadItinerary(tour.id)}
                    className="w-full rounded-xl bg-white border-2 border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-700 hover:border-[#2d5f3f] hover:text-[#2d5f3f] hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <Download className="size-4 transition-transform group-hover:translate-y-0.5" />
                    Download Itinerary (PDF)
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Tour CTA */}
        <div className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2d5f3f] via-blue-700 to-purple-700 p-8 sm:p-12 text-center text-white shadow-2xl">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)`,
            }}></div>
          </div>
          
          <div className="relative">
            <div className="inline-flex size-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <MapPin className="size-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Need a Custom Group Tour?</h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              We specialize in creating personalized itineraries for schools, colleges, and corporate groups. Contact us for a custom quote tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/9856122727"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#2d5f3f] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                WhatsApp Us
                <ArrowRight className="size-5" />
              </a>
              <a
                href="tel:+919856112727"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300"
              >
                Call Now
                <Clock className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>
        {`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .bg-size-200 {
          background-size: 200% 100%;
        }

        .bg-pos-0 {
          background-position: 0% 0%;
        }

        .bg-pos-100 {
          background-position: 100% 0%;
        }
        `}
      </style>
    </div>
  );
}