import { Home, Users, Check, X, ArrowLeft, Bed, Bath, Wifi, Car, UtensilsCrossed, Tv } from 'lucide-react';

interface VillaType {
  id: string;
  name: string;
  bhk: string;
  capacity: string;
  price: number;
  image: string;
  features: string[];
  amenities: string[];
  specifications: {
    bedrooms: string;
    bathrooms: string;
    area: string;
  };
}

interface VillaBookingPageProps {
  onBookNow?: (villaType: VillaType) => void;
  onBack?: () => void;
}

const villaTypes: VillaType[] = [
  {
    id: '2bhk-villa',
    name: '2 BHK Villa',
    bhk: '2 BHK',
    capacity: '8-10 People',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    features: [
      'Fully furnished rooms',
      'Modern kitchen',
      'Private garden area',
      'Parking for 2 vehicles',
      '24/7 security',
      'Power backup',
    ],
    amenities: ['WiFi', 'TV', 'AC', 'Geyser', 'Refrigerator', 'Washing Machine'],
    specifications: {
      bedrooms: '2 Bedrooms + Living Room',
      bathrooms: '2 Bathrooms',
      area: '1200 sq.ft',
    },
  },
  {
    id: '3bhk-villa',
    name: '3 BHK Villa',
    bhk: '3 BHK',
    capacity: '11-16 People',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    features: [
      'Spacious interiors',
      'Modular kitchen',
      'Private lawn & garden',
      'Parking for 3 vehicles',
      '24/7 security',
      'Power backup',
      'Balcony with views',
    ],
    amenities: ['WiFi', 'Smart TV', 'AC in all rooms', 'Geyser', 'Refrigerator', 'Washing Machine', 'Microwave'],
    specifications: {
      bedrooms: '3 Bedrooms + Living & Dining',
      bathrooms: '3 Bathrooms',
      area: '1800 sq.ft',
    },
  },
  {
    id: '4bhk-villa',
    name: '4 BHK Villa',
    bhk: '4 BHK',
    capacity: '16+ People',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    features: [
      'Luxurious villa',
      'Premium kitchen',
      'Large private garden',
      'Parking for 4 vehicles',
      '24/7 security',
      'Power backup',
      'Multiple balconies',
      'Entertainment area',
    ],
    amenities: ['High-speed WiFi', 'Smart TV', 'AC in all rooms', 'Geyser', 'Double-door Refrigerator', 'Washing Machine', 'Microwave', 'Water Purifier'],
    specifications: {
      bedrooms: '4 Bedrooms + Living & Dining',
      bathrooms: '4 Bathrooms',
      area: '2500 sq.ft',
    },
  },
];

export default function VillaBookingPage({ onBookNow, onBack }: VillaBookingPageProps) {
  const handleBookNow = (villa: VillaType) => {
    if (onBookNow) {
      onBookNow(villa);
    } else {
      alert(`Booking ${villa.name} - ₹${villa.price}/night`);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf7]">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button
              onClick={handleBack}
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
            <Home className="size-8" />
          </div>
          <h1 className="mb-4 text-3xl sm:text-4xl font-bold">Luxury Villas for Rent</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-sm sm:text-base">
            Premium villas available for rent in Pune & Mumbai. Perfect for family gatherings, weekend getaways, and special celebrations.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Fully furnished</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Premium amenities</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Villa Types */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {villaTypes.map((villa) => (
            <div
              key={villa.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Capacity Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg flex items-center gap-2">
                    <Users className="size-4 text-[#2d5f3f]" />
                    <span className="text-sm font-medium text-gray-900">{villa.capacity}</span>
                  </div>
                </div>

                {/* BHK Badge */}
                <div className="absolute top-4 left-4">
                  <div className="bg-[#2d5f3f] px-3 py-1.5 rounded-lg shadow-lg">
                    <span className="text-sm font-semibold text-white">{villa.bhk}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#2d5f3f] mb-2">{villa.name}</h3>
                
                {/* Price */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">₹{villa.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm">/ night</span>
                  </div>
                </div>

                {/* Specifications */}
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Bed className="size-4 text-[#2d5f3f]" />
                      <span>{villa.specifications.bedrooms}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Bath className="size-4 text-[#2d5f3f]" />
                      <span>{villa.specifications.bathrooms}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Home className="size-4 text-[#2d5f3f]" />
                      <span>{villa.specifications.area}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-3 font-medium">Features:</p>
                  <ul className="space-y-2">
                    {villa.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-3 font-medium">Amenities:</p>
                  <div className="flex flex-wrap gap-2">
                    {villa.amenities.slice(0, 6).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-[#2d5f3f]/10 text-[#2d5f3f] text-xs rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => handleBookNow(villa)}
                  className="w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-3 text-sm font-semibold text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all duration-300"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Terms */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-[#2d5f3f] mb-6 text-center">Booking Terms & Conditions</h2>
          
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="bg-[#fdfaf7] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Check className="size-5 text-[#2d5f3f]" />
                What's Included
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Fully furnished villa</li>
                <li>• All listed amenities</li>
                <li>• Housekeeping service</li>
                <li>• Power backup</li>
                <li>• Parking space</li>
                <li>• 24/7 security</li>
              </ul>
            </div>

            <div className="bg-[#fdfaf7] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <X className="size-5 text-red-600" />
                Not Included
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Food & beverages</li>
                <li>• Transportation</li>
                <li>• Personal expenses</li>
                <li>• Event decorations</li>
                <li>• Extra housekeeping</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Information</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Security deposit required at check-in (refundable)</li>
              <li>• Valid ID proof (Aadhaar/PAN/Passport) mandatory for all adults</li>
              <li>• Minimum booking: 1 night | Maximum guests as per villa capacity</li>
              <li>• Check-in: 2:00 PM | Check-out: 11:00 AM</li>
              <li>• Smoking allowed only in designated outdoor areas</li>
              <li>• Parties/events require prior approval and additional charges</li>
              <li>• Damage to property will be charged as per actual cost</li>
              <li>• Pets allowed with prior notice (additional cleaning fee applies)</li>
              <li>• Cancellation: Full refund if cancelled 7+ days before check-in</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}