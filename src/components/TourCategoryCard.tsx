import { useState } from 'react';
import { Check, Download, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export interface TourCategory {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  tours: string[];
  tag?: string;
  departureInfo?: string;
}

interface TourCategoryCardProps {
  category: TourCategory;
  onBookNow?: () => void;
  onExploreTours?: () => void;
}

export function TourCategoryCard({
  category,
  onBookNow,
  onExploreTours,
}: TourCategoryCardProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg p-6"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <h3 className="text-xl text-[#2d5f3f] mb-4">{category.title}</h3>

      <ul className="space-y-2 mb-4">
        {category.tours.map((tour, index) => (
          <li key={index} className="flex items-center gap-2">
            <Check className="size-4 text-[#2d5f3f]" />
            <span>{tour}</span>
          </li>
        ))}
      </ul>

      <div className="space-y-3">
        <button
          onClick={onExploreTours}
          className="w-full rounded-lg bg-[#2d5f3f] px-4 py-2 text-white"
        >
          Explore Tours
        </button>

        <button
          onClick={onBookNow}
          className="w-full rounded-lg border border-[#2d5f3f] px-4 py-2 text-[#2d5f3f]"
        >
          Book Now
        </button>
      </div>
    </motion.div>
  );
}
