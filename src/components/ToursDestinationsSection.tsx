import { MapPin, ArrowRight } from 'lucide-react';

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
}

const tourDestinations: TourDestination[] = [
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    state: 'Rajasthan',
    image: 'https://images.unsplash.com/photo-1670687174580-c003b4716959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1NjUzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Desert landscapes, royal palaces, vibrant culture, and historic forts',
    tourCount: 8,
    startingPrice: 4999,
    highlights: ['Jaipur', 'Udaipur', 'Jaisalmer', 'Jodhpur'],
  },
  {
    id: 'himachal',
    name: 'Himachal Pradesh',
    state: 'Himachal Pradesh',
    image: 'https://images.unsplash.com/photo-1709907153050-a668b4473c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hY2hhbCUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Snow-capped mountains, apple orchards, Buddhist monasteries, and adventure sports',
    tourCount: 12,
    startingPrice: 5999,
    highlights: ['Manali', 'Kasol', 'Dharamshala', 'Spiti'],
  },
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    image: 'https://images.unsplash.com/photo-1727276883315-53b22b811f43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMGNvYXN0YWx8ZW58MXx8fHwxNzY1NjUzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Pristine beaches, Portuguese heritage, vibrant nightlife, and water sports',
    tourCount: 6,
    startingPrice: 3499,
    highlights: ['North Goa', 'South Goa', 'Dudhsagar', 'Old Goa'],
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    state: 'Maharashtra',
    image: 'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Hill stations, ancient caves, Maratha forts, and coastal getaways',
    tourCount: 10,
    startingPrice: 2499,
    highlights: ['Lonavala', 'Mahabaleshwar', 'Malvan', 'Ajanta-Ellora'],
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    state: 'Karnataka',
    image: 'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Ancient ruins, coffee plantations, beaches, and architectural marvels',
    tourCount: 7,
    startingPrice: 3999,
    highlights: ['Hampi', 'Coorg', 'Gokarna', 'Chikmagalur'],
  },
  {
    id: 'pondicherry',
    name: 'Pondicherry',
    state: 'Pondicherry',
    image: 'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'French colonial charm, serene beaches, spiritual retreats, and cafes',
    tourCount: 4,
    startingPrice: 3299,
    highlights: ['French Quarter', 'Auroville', 'Paradise Beach', 'Mahabalipuram'],
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    state: 'Tamil Nadu',
    image: 'https://images.unsplash.com/photo-1627907022483-98477b83f92a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMHRlbXBsZSUyMGluZGlhfGVufDF8fHx8MTc2NTgxMTk3OHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Temple architecture, hill stations, classical heritage, and coastal beauty',
    tourCount: 9,
    startingPrice: 4299,
    highlights: ['Ooty', 'Kodaikanal', 'Rameswaram', 'Kanyakumari'],
  },
  {
    id: 'kerala',
    name: 'Kerala',
    state: 'Kerala',
    image: 'https://images.unsplash.com/photo-1668829297425-a3732c217ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YW4lMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzY1NjUzNjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Backwaters, houseboats, tea gardens, Ayurveda, and tropical beauty',
    tourCount: 8,
    startingPrice: 5499,
    highlights: ['Munnar', 'Alleppey', 'Thekkady', 'Wayanad'],
  },
  {
    id: 'north-east',
    name: 'North East India',
    state: 'Seven Sisters',
    image: 'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Untouched valleys, tribal culture, monasteries, and natural wonders',
    tourCount: 6,
    startingPrice: 7999,
    highlights: ['Meghalaya', 'Sikkim', 'Arunachal', 'Kaziranga'],
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    state: 'Uttarakhand',
    image: 'https://images.unsplash.com/photo-1668829297425-a3732c217ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YW4lMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzY1NjUzNjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Spiritual destinations, Himalayan peaks, yoga retreats, and adventure',
    tourCount: 10,
    startingPrice: 4799,
    highlights: ['Rishikesh', 'Nainital', 'Mussoorie', 'Jim Corbett'],
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    state: 'Jammu & Kashmir',
    image: 'https://images.unsplash.com/photo-1709907153050-a668b4473c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hY2hhbCUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Paradise on Earth, Dal Lake, houseboats, meadows, and snowy peaks',
    tourCount: 7,
    startingPrice: 8999,
    highlights: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonamarg'],
  },
];

export function ToursDestinationsSection({ onExploreTours }: ToursDestinationsSectionProps) {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">
            Tour Destinations Across India
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
            Explore curated tours to India's most beautiful destinations with complete packages
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tourDestinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-[#fdfaf7] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Price Badge */}
                <div className="absolute top-3 right-3">
                  <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-lg">
                    <p className="text-xs text-gray-600">Starting from</p>
                    <p className="text-[#2d5f3f] font-semibold">₹{destination.startingPrice.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                {/* Title */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white text-lg sm:text-xl mb-1">
                    {destination.name}
                  </h3>
                  <div className="flex items-center gap-1 text-white/90 text-xs">
                    <MapPin className="size-3" />
                    <span>{destination.state}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-3 leading-relaxed line-clamp-2">
                  {destination.description}
                </p>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {destination.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white border border-gray-200 text-gray-700 px-2 py-1 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tour Count */}
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
                  <span className="text-xs text-gray-500">
                    {destination.tourCount} Tour{destination.tourCount > 1 ? 's' : ''} Available
                  </span>
                </div>

                {/* CTA */}
                <button
                  onClick={() => onExploreTours(destination.id)}
                  className="w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-4 py-2.5 text-sm text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-3"
                >
                  <span>Explore Tours</span>
                  <ArrowRight className="size-4 transition-all" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
