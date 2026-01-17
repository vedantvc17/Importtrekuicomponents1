import { Tent, Users, Check, X, ArrowLeft } from 'lucide-react';

interface TentType {
  id: string;
  name: string;
  capacity: number;
  price: number;
  image: string;
  features: string[];
  specifications: {
    dimensions: string;
    weight: string;
    material: string;
  };
}

interface TentRentalPageProps {
  onRentNow: (tentType: TentType) => void;
  onBack: () => void;
}

const tentTypes: TentType[] = [
  {
    id: '2-person-tent',
    name: '2-Person Tent',
    capacity: 2,
    price: 400,
    image: 'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG1vdW50YWlufGVufDF8fHx8MTc2NTYwNjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'Waterproof & windproof',
      'Easy setup (5 minutes)',
      'Ventilation windows',
      'Storage pockets',
      'Lightweight & portable',
      'Ground sheet included',
    ],
    specifications: {
      dimensions: '2.1m x 1.5m x 1.1m',
      weight: '2.5 kg',
      material: 'Polyester with PU coating',
    },
  },
  {
    id: '3-person-tent',
    name: '3-Person Tent',
    capacity: 3,
    price: 500,
    image: 'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG1vdW50YWlufGVufDF8fHx8MTc2NTYwNjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'Spacious interior',
      'Waterproof & windproof',
      'Quick setup design',
      'Multiple ventilation points',
      'Gear storage vestibule',
      'Reflective guy lines',
    ],
    specifications: {
      dimensions: '2.4m x 1.8m x 1.2m',
      weight: '3.2 kg',
      material: 'Ripstop Polyester with PU coating',
    },
  },
  {
    id: '4-person-tent',
    name: '4-Person Tent',
    capacity: 4,
    price: 600,
    image: 'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG1vdW50YWlufGVufDF8fHx8MTc2NTYwNjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: [
      'Family-sized camping',
      'Full waterproof coverage',
      'Standing height design',
      'Multiple rooms option',
      'Large entrance vestibule',
      'Internal storage pockets',
    ],
    specifications: {
      dimensions: '3.0m x 2.1m x 1.5m',
      weight: '4.5 kg',
      material: 'Heavy-duty Polyester with PU coating',
    },
  },
];

export function TentRentalPage({ onRentNow, onBack }: TentRentalPageProps) {
  return (
    <div className="min-h-screen bg-[#fdfaf7]">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-[#2d5f3f] transition-colors"
            >
              <ArrowLeft className="size-5" />
              <span className="text-sm">Back to Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#2d5f3f] to-[#1e4428] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
            <Tent className="size-8" />
          </div>
          <h1 className="mb-4 text-3xl sm:text-4xl">Tents on Rent</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-sm sm:text-base">
            Quality camping tents available for rent in Pune & Mumbai. Perfect for weekend treks, camping trips, and outdoor adventures.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Well-maintained gear</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Easy pickup/delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Affordable rates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tent Types */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tentTypes.map((tent) => (
            <div
              key={tent.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={tent.image}
                  alt={tent.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Capacity Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <Users className="size-4 text-[#2d5f3f]" />
                    <span className="text-sm font-medium text-gray-900">{tent.capacity} People</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl text-[#2d5f3f] mb-2">{tent.name}</h3>
                
                {/* Price */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl text-gray-900">₹{tent.price}</span>
                    <span className="text-gray-500 text-sm">/ night</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-3 font-medium">Features:</p>
                  <ul className="space-y-2">
                    {tent.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specifications */}
                <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2 font-medium">Specifications:</p>
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Dimensions:</span>
                      <span className="font-medium">{tent.specifications.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Weight:</span>
                      <span className="font-medium">{tent.specifications.weight}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Material:</span>
                      <span className="font-medium">{tent.specifications.material}</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => onRentNow(tent)}
                  className="w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-3 text-sm text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300"
                >
                  Rent Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rental Terms */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl text-[#2d5f3f] mb-6 text-center">Rental Terms & Conditions</h2>
          
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="bg-[#fdfaf7] rounded-xl p-6">
              <h3 className="text-lg text-gray-900 mb-3 flex items-center gap-2">
                <Check className="size-5 text-[#2d5f3f]" />
                What's Included
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Tent with rainfly</li>
                <li>• Ground sheet/footprint</li>
                <li>• Tent poles and pegs</li>
                <li>• Carry bag</li>
                <li>• Setup instructions</li>
              </ul>
            </div>

            <div className="bg-[#fdfaf7] rounded-xl p-6">
              <h3 className="text-lg text-gray-900 mb-3 flex items-center gap-2">
                <X className="size-5 text-red-600" />
                Not Included
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Sleeping bags</li>
                <li>• Sleeping mats</li>
                <li>• Camping lights</li>
                <li>• Cooking equipment</li>
                <li>• Transport to site</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg text-gray-900 mb-3">Important Information</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Security deposit required at the time of pickup</li>
              <li>• Valid ID proof (Aadhaar/PAN) mandatory</li>
              <li>• Minimum rental period: 1 night</li>
              <li>• Return tents clean and dry</li>
              <li>• Damage charges applicable if tent is torn or severely damaged</li>
              <li>• Pickup available at our Pune & Mumbai offices</li>
              <li>• Home delivery available (extra charges apply)</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
