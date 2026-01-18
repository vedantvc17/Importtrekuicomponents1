import { useState, useEffect, useRef } from 'react';
import { Calendar, Mountain, Timer, TrendingUp, MapPin, Star, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface PremiumTrek {
  id: string;
  name: string;
  slug: string;
  location: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: string;
  altitude?: string;
  images: string[];
  price: number;
  originalPrice?: number;
  nextDate: string;
  upcomingDates?: string[];
  badge?: 'Best Seller' | 'Monsoon Special' | 'Limited Seats';
  highlight?: string;
  rating?: number;
  reviews?: number;
}

interface PremiumTrekCardProps {
  trek: PremiumTrek;
  onViewDetails?: (trekId: string) => void;
  onBookNow?: () => void;
  onDownloadItinerary?: () => void;
}

export function PremiumTrekCard({ trek, onViewDetails, onBookNow, onDownloadItinerary }: PremiumTrekCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const intervalRef = useRef<number | null>(null);


  useEffect(() => {
    if (isHovering && trek.images.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % trek.images.length);
      }, 800);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setCurrentImageIndex(0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovering, trek.images.length]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'Best Seller':
        return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
      case 'Monsoon Special':
        return 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white';
      case 'Limited Seats':
        return 'bg-gradient-to-r from-red-500 to-pink-500 text-white';
      default:
        return 'bg-gray-900 text-white';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 relative"
    >
      {/* Image Area */}
      <div
        className="relative h-64 overflow-hidden"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="relative w-full h-full">
          {trek.images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700"
                style={{
                  backgroundImage: `url(${image})`,
                  transform: isHovering ? 'scale(1.05)' : 'scale(1)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badge */}
        {trek.badge && (
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1.5 rounded-full text-xs backdrop-blur-sm ${getBadgeColor(trek.badge)}`}>
              {trek.badge}
            </span>
          </div>
        )}

        {/* Rating */}
        {trek.rating && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            <span className="text-sm text-gray-900">{trek.rating}</span>
            {trek.reviews && (
              <span className="text-xs text-gray-600">({trek.reviews}+)</span>
            )}
          </div>
        )}

        {/* Image Dots */}
        {trek.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {trek.images.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentImageIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Trek Name & Location */}
        <div className="mb-4">
          <h3 className="mb-2 text-gray-900">{trek.name}</h3>
          <div className="flex items-center gap-1.5 text-gray-600">
            <MapPin className="size-4" />
            <span className="text-sm">{trek.location}</span>
          </div>
        </div>

        {/* Trek Info Icons */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className={`px-3 py-1.5 rounded-lg text-xs ${getDifficultyColor(trek.difficulty)}`}>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="size-3" />
              <span>{trek.difficulty}</span>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs flex items-center gap-1.5">
            <Timer className="size-3" />
            <span>{trek.duration}</span>
          </div>
          {trek.altitude && (
            <div className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs flex items-center gap-1.5">
              <Mountain className="size-3" />
              <span>{trek.altitude}</span>
            </div>
          )}
        </div>

        {/* Pricing */}
        <div className="mb-4">
          <div className="flex items-baseline gap-2 mb-1">
            {trek.originalPrice && (
              <span className="text-sm text-gray-400 line-through">₹{trek.originalPrice}</span>
            )}
            <span className="text-2xl text-gray-900">₹{trek.price}</span>
          </div>
          <p className="text-xs text-gray-500">Starting from</p>
        </div>

        {/* Next Date with Calendar Popup */}
        <div className="mb-4 pb-4 border-b border-gray-100 relative">
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#2d5f3f] transition-colors w-full"
          >
            <Calendar className="size-4 text-[#2d5f3f]" />
            <span>Next Date: {trek.nextDate}</span>
          </button>
          {trek.highlight && (
            <p className="mt-2 text-xs text-orange-600 font-medium">{trek.highlight}</p>
          )}

          {/* Calendar Popup */}
          <AnimatePresence>
            {showCalendar && trek.upcomingDates && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl p-4 z-50 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm text-gray-900">Upcoming Dates</h4>
                  <button onClick={() => setShowCalendar(false)}>
                    <X className="size-4 text-gray-500" />
                  </button>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {trek.upcomingDates.map((date, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#2d5f3f]/5 text-sm text-gray-700 hover:text-[#2d5f3f] transition-colors"
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <button
              className="flex-1 rounded-xl bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-4 py-3 text-sm text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300 hover:scale-105"
              onClick={() => onBookNow && onBookNow()}
            >
              Book Now
            </button>
            <button
              className="flex-1 rounded-xl border-2 border-[#2d5f3f] px-4 py-3 text-sm text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white transition-all duration-300"
              onClick={() => onViewDetails && onViewDetails(trek.id)}
            >
              View Details
            </button>
          </div>
          {onDownloadItinerary && (
            <button
              className="w-full rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm text-gray-700 hover:border-[#2d5f3f] hover:bg-[#2d5f3f]/5 transition-all duration-300 flex items-center justify-center gap-2"
              onClick={onDownloadItinerary}
            >
              <Download className="size-4" />
              <span>Download Itinerary</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}