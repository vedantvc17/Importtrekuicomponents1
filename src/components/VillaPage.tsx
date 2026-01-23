import { Home, Users, Check, X, ArrowLeft, Bed, Bath, Wifi, Car, UtensilsCrossed, Tv } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();

  const handleBookNow = (villa: VillaType) => {
    if (onBookNow) {
      onBookNow(villa);
    } else {
      alert(`Booking ${villa.name} - ₹${villa.price}/night`);
      navigate('/booking', { state: { villa } });
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/');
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
              <div className="relative h-56 overflow-hidden">
                <img src={villa.image} alt={villa.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#2d5f3f] mb-2">{villa.name}</h3>

                <div className="mb-4 pb-4 border-b border-gray-200">
                  <span className="text-3xl font-bold text-gray-900">₹{villa.price.toLocaleString()}</span>
                  <span className="text-gray-500 text-sm"> / night</span>
                </div>

                <button
                  onClick={() => handleBookNow(villa)}
                  className="w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-3 text-sm font-semibold text-white"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
