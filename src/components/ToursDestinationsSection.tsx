import { MapPin } from 'lucide-react';

interface TourDestination {
  id: string;
  name: string;
  state: string;
  image: string;
  description: string;
  tourCount: number;
  startingPrice: number;
  highlights: string[];
}

interface ToursDestinationsSectionProps {
  onExploreTours: (destinationId: string) => void;
  onBookNow: (destinationId: string) => void;
}

export function ToursDestinationsSection({
  onExploreTours,
  onBookNow,
}: ToursDestinationsSectionProps) {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tourDestinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-[#fdfaf7] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white text-lg">{destination.name}</h3>
                  <div className="flex items-center gap-1 text-white/90 text-xs">
                    <MapPin className="size-3" />
                    <span>{destination.state}</span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <p className="text-gray-600 text-sm mb-3">
                  {destination.description}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => onExploreTours(destination.id)}
                    className="flex-1 rounded-lg border-2 border-[#2d5f3f] px-4 py-2.5 text-sm text-[#2d5f3f]"
                  >
                    Explore Tours
                  </button>

                  <button
                    onClick={() => onBookNow(destination.id)}
                    className="flex-1 rounded-lg bg-[#2d5f3f] px-4 py-2.5 text-sm text-white"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
