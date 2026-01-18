import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Clock, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface Trek {
  id: string;
  title: string;
  date: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Difficult';
  duration: string;
  price: number;
  image: string;
}

interface TrekCardProps {
  trek: Trek;
  onBookNow?: (trek: Trek) => void;
}


export function TrekCard({ trek, onBookNow }: TrekCardProps) {

  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-xl bg-[#fdfaf7] shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={trek.image}
          alt={trek.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="mb-2 text-[#2d5f3f]">{trek.title}</h3>

        <div className="mb-3 flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="size-4" />
            <span>{trek.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp className="size-4" />
            <span>{trek.difficulty}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="size-4" />
            <span>{trek.duration}</span>
          </div>
        </div>

        <div className="mb-4 text-gray-900">
          From ₹{trek.price.toLocaleString('en-IN')}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/trek/${trek.id}`)}
            className="w-1/2 rounded-lg border border-[#2d5f3f] px-4 py-3 text-sm font-medium text-[#2d5f3f] transition-all hover:bg-[#2d5f3f] hover:text-white"
          >
            View Details
          </button>

          <button
             onClick={(e) => {e.stopPropagation();onBookNow?.(trek);}}

            className="w-1/2 rounded-lg bg-[#2d5f3f] px-4 py-3 text-sm font-medium text-white transition-all hover:bg-[#244d33]"
>
  Book Now
</button>
        </div>
      </div>
    </div>
  );
}
