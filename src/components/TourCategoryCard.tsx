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
}

export function TourCategoryCard({ category }: TourCategoryCardProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Image Area */}
      <div className="relative h-48 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-all duration-700"
          style={{
            backgroundImage: `url(${category.image})`,
            transform: isHovering ? 'scale(1.1)' : 'scale(1)',
            filter: isHovering ? 'brightness(1.1)' : 'brightness(1)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        {/* Tag */}
        {category.tag && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1.5 rounded-full text-xs bg-gradient-to-r from-orange-500 to-pink-500 text-white backdrop-blur-sm">
              {category.tag}
            </span>
          </div>
        )}

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-white mb-1">{category.title}</h3>
          {category.subtitle && (
            <p className="text-white/80 text-sm">{category.subtitle}</p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Departure Info */}
        {category.departureInfo && (
          <div className="mb-4 pb-4 border-b border-gray-100">
            <p className="text-sm text-gray-600">{category.departureInfo}</p>
          </div>
        )}

        {/* Tour List */}
        <ul className="space-y-3 mb-6">
          {category.tours.map((tour, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="flex-shrink-0 mt-0.5">
                <div className="size-5 rounded-full bg-gradient-to-br from-[#2d5f3f] to-[#1e4428] flex items-center justify-center">
                  <Check className="size-3 text-white" />
                </div>
              </div>
              <span className="text-gray-700">{tour}</span>
            </motion.li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <button className="w-full rounded-xl bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-3 text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 group">
            <span>Explore Tours</span>
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full rounded-xl border-2 border-gray-200 px-6 py-3 text-gray-700 hover:border-[#2d5f3f] hover:bg-[#2d5f3f]/5 transition-all duration-300 flex items-center justify-center gap-2">
            <Download className="size-4" />
            <span>Download Itinerary</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
