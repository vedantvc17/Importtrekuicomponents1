import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Users } from 'lucide-react';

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
}

export function TourCard({ tour }: TourCardProps) {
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
        
        <button className="w-full rounded-lg bg-[#2d5f3f] px-6 py-3 text-sm uppercase tracking-wide text-white transition-all hover:bg-[#244d33]">
          View Details
        </button>
      </div>
    </div>
  );
}
