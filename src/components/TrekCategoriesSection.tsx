import { Mountain, Clock, Gauge } from 'lucide-react';

interface TrekCategory {
  id: string;
  name: string;
  region: string;
  image: string;
  description: string;
  trekkingSeasons: string;
  popularTreks: string[];
  difficulty: string;
  duration: string;
}

interface TrekCategoriesSectionProps {
  onViewDetails: (categoryId: string) => void;
  onBookNow: (categoryId: string) => void;
}

const trekCategories: TrekCategory[] = [
  {
    id: 'sahyadri-treks',
    name: 'Sahyadri Treks',
    region: 'Maharashtra',
    image: 'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Explore the historic Western Ghats with monsoon waterfalls, ancient forts, and lush valleys',
    trekkingSeasons: 'Jun-Feb',
    popularTreks: ['Rajgad', 'Harishchandragad', 'Kalsubai', 'Andharban', 'Torna'],
    difficulty: 'Easy to Hard',
    duration: '1-2 Days',
  },
  {
    id: 'goa-treks',
    name: 'Goa Treks',
    region: 'Goa',
    image: 'https://images.unsplash.com/photo-1727276883315-53b22b811f43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMGNvYXN0YWx8ZW58MXx8fHwxNzY1NjUzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Beach trails, jungle treks, and spice plantations combined with coastal beauty',
    trekkingSeasons: 'Oct-Mar',
    popularTreks: ['Dudhsagar Falls', 'Netravali', 'Sonsogor Trek', 'Tambdi Surla'],
    difficulty: 'Easy to Medium',
    duration: '1 Day',
  },
  {
    id: 'himalayan-treks',
    name: 'Himalayan Treks',
    region: 'Himachal & Uttarakhand',
    image: 'https://images.unsplash.com/photo-1668829297425-a3732c217ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YW4lMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzY1NjUzNjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'High-altitude adventures with snow peaks, alpine meadows, and breathtaking mountain vistas',
    trekkingSeasons: 'Apr-Jun, Sep-Nov',
    popularTreks: ['Triund', 'Kheerganga', 'Kedarkantha', 'Valley of Flowers', 'Hampta Pass'],
    difficulty: 'Medium to Hard',
    duration: '3-7 Days',
  },
];

export function TrekCategoriesSection({ onViewDetails, onBookNow }: TrekCategoriesSectionProps) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
      <div className="mb-8 sm:mb-12 text-center">
        <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">
          Trek Categories
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed px-4">
          Choose your adventure from our curated trekking regions across India
        </p>
      </div>

      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {trekCategories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs text-[#2d5f3f] font-medium shadow-lg">
                  {category.region}
                </span>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white text-xl sm:text-2xl mb-1">
                  {category.name}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {category.description}
              </p>

              {/* Info Grid */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2 bg-gray-50 rounded-lg">
                  <Gauge className="size-4 text-[#2d5f3f] mx-auto mb-1" />
                  <p className="text-xs text-gray-600">{category.difficulty}</p>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded-lg">
                  <Clock className="size-4 text-[#2d5f3f] mx-auto mb-1" />
                  <p className="text-xs text-gray-600">{category.duration}</p>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded-lg">
                  <Mountain className="size-4 text-[#2d5f3f] mx-auto mb-1" />
                  <p className="text-xs text-gray-600">{category.trekkingSeasons}</p>
                </div>
              </div>

              {/* Popular Treks */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Popular Treks:</p>
                <div className="flex flex-wrap gap-1.5">
                  {category.popularTreks.slice(0, 3).map((trek, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-[#2d5f3f]/5 text-[#2d5f3f] px-2 py-1 rounded-full"
                    >
                      {trek}
                    </span>
                  ))}
                  {category.popularTreks.length > 3 && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      +{category.popularTreks.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex gap-2">
                <button
                  onClick={() => onViewDetails(category.id)}
                  className="flex-1 rounded-lg border-2 border-[#2d5f3f] px-4 py-2.5 text-sm text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white transition-all duration-300"
                >
                  View Details
                </button>
                <button
                  onClick={() => onBookNow(category.id)}
                  className="flex-1 rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-4 py-2.5 text-sm text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
