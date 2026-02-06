import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface Tour {
  id: string;
  title: string;
  date: string;
  location: string;
  duration: string;
  price: number;
  image: string;
}

interface TourCardProps {
  tour: Tour;
  onBookNow?: (tour: Tour) => void;
}

export function TourCard({ tour, onBookNow }: TourCardProps) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-xl bg-[#fdfaf7] shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={tour.image}
          alt={tour.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="mb-2 text-[#2d5f3f]">{tour.title}</h3>

        <div className="mb-3 flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="size-4" />
            <span>{tour.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="size-4" />
            <span>{tour.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="size-4" />
            <span>{tour.duration}</span>
          </div>
        </div>

        <div className="mb-4 text-gray-900">
          From ₹{tour.price.toLocaleString('en-IN')}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/tour/${tour.id}`)}
            className="w-1/2 rounded-lg border border-[#2d5f3f] px-4 py-3 text-sm font-medium text-[#2d5f3f] transition-all hover:bg-[#2d5f3f] hover:text-white"
          >
            Explore Tour
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookNow?.(tour);
            }}
            className="w-1/2 rounded-lg bg-[#2d5f3f] px-4 py-3 text-sm font-medium text-white transition-all hover:bg-[#244d33]"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
