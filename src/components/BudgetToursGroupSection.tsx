import { Users, Calendar, Shield, ArrowRight } from 'lucide-react';

interface BudgetTour {
  id: string;
  destination: string;
  image: string;
  groupSize: string;
  duration: string;
  price: number;
  highlights: string[];
  targetAudience: string[];
}

interface BudgetToursGroupSectionProps {
  onBookNow: (tourId: string) => void;
}

const budgetTours: BudgetTour[] = [
  {
    id: 'manali-group-tour',
    destination: 'Manali',
    image: 'https://images.unsplash.com/photo-1709907153050-a668b4473c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hY2hhbCUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    groupSize: 'Min 20 people',
    duration: '4D/3N',
    price: 5999,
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
    destination: 'Rajasthan',
    image: 'https://images.unsplash.com/photo-1670687174580-c003b4716959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1NjUzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    groupSize: 'Min 20 people',
    duration: '5D/4N',
    price: 7999,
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
    destination: 'Kerala',
    image: 'https://images.unsplash.com/photo-1668829297425-a3732c217ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YW4lMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzY1NjUzNjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    groupSize: 'Min 20 people',
    duration: '5D/4N',
    price: 8499,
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
];

export function BudgetToursGroupSection({ onBookNow }: BudgetToursGroupSectionProps) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
      <div className="mb-8 sm:mb-12 text-center">
        <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">
          Budget Tours for Schools, Colleges & Corporate Groups
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed px-4">
          Safe, affordable and educational tours with custom itineraries, trained coordinators, and PAN-India destinations.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
          <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <Shield className="size-8 text-[#2d5f3f]" />
          </div>
          <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Safety First</h3>
          <p className="text-gray-600 text-sm">Certified leaders & first-aid support</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
          <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <Users className="size-8 text-[#2d5f3f]" />
          </div>
          <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Group Friendly</h3>
          <p className="text-gray-600 text-sm">Special rates for large groups</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
          <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <Calendar className="size-8 text-[#2d5f3f]" />
          </div>
          <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Custom Planning</h3>
          <p className="text-gray-600 text-sm">Tailored itineraries</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
          <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
            <Shield className="size-8 text-[#2d5f3f]" />
          </div>
          <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Educational</h3>
          <p className="text-gray-600 text-sm">Learning-oriented programs</p>
        </div>
      </div>

      {/* Tour Cards */}
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {budgetTours.map((tour) => (
          <div
            key={tour.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={tour.image}
                alt={tour.destination}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              
              {/* Budget Badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-green-500 text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
                  Budget-Friendly
                </span>
              </div>

              {/* Destination */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white text-2xl mb-2">{tour.destination}</h3>
                <div className="flex items-center gap-3 text-white/90 text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="size-4" />
                    <span>{tour.groupSize}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="size-4" />
                    <span>{tour.duration}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Price */}
              <div className="mb-4 pb-4 border-b border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Starting from</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl text-[#2d5f3f]">₹{tour.price.toLocaleString('en-IN')}</span>
                  <span className="text-gray-500 text-sm">per person</span>
                </div>
              </div>

              {/* Target Audience */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Perfect for:</p>
                <div className="flex flex-wrap gap-1.5">
                  {tour.targetAudience.map((audience, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-[#2d5f3f]/10 text-[#2d5f3f] px-2.5 py-1 rounded-full"
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-5">
                <p className="text-xs text-gray-500 mb-2">Highlights:</p>
                <ul className="space-y-1.5">
                  {tour.highlights.slice(0, 4).map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <ArrowRight className="size-3.5 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                      <span className="text-xs">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <button
                onClick={() => onBookNow(tour.id)}
                className="w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-3 text-sm text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Contact for Custom Groups */}
      <div className="mt-12 bg-gradient-to-br from-[#2d5f3f] to-[#1e4428] rounded-2xl p-8 text-center text-white">
        <h3 className="text-xl sm:text-2xl mb-3">Need a Custom Group Tour?</h3>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto text-sm sm:text-base">
          We specialize in creating personalized itineraries for schools, colleges, and corporate groups. Contact us for a custom quote.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://wa.me/9856122727"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#2d5f3f] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span>WhatsApp Us</span>
          </a>
          <a
            href="tel:+919856112727"
            className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border-2 border-white px-6 py-3 rounded-lg hover:bg-white/20 transition-colors"
          >
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
