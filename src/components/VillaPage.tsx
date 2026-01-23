import { Home, Users, Check, X, ArrowLeft, Bed, Bath, Wifi, Car, UtensilsCrossed, Tv, Sparkles, Shield, Clock, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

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
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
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
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(45, 95, 63, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(45, 95, 63, 0.3) 0%, transparent 50%)`,
          animation: 'pulse 8s ease-in-out infinite'
        }}></div>
      </div>

      {/* Header with Glass Effect */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-white/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={handleBack}
              className="group flex items-center gap-2 text-gray-700 hover:text-[#2d5f3f] transition-all duration-300 transform hover:-translate-x-1"
            >
              <ArrowLeft className="size-5 transition-transform group-hover:scale-110" />
              <span className="text-sm font-medium">Back to Home</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-amber-500 animate-pulse" />
              <span className="text-sm font-semibold text-gray-800 hidden sm:inline">Premium Stays</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-br from-[#2d5f3f] via-[#1e4428] to-[#2d5f3f] text-white py-20 sm:py-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Villa Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d5f3f]/90 via-[#1e4428]/85 to-[#2d5f3f]/90"></div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8 inline-flex size-24 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm animate-bounce shadow-2xl" style={{ animationDuration: '3s' }}>
            <Home className="size-12 drop-shadow-lg" />
          </div>
          <h1 className="mb-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight drop-shadow-2xl">
            <span className="text-white">
              Luxury Villas for Rent
            </span>
          </h1>
          <p className="text-white text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed drop-shadow-lg font-medium">
            Premium villas available for rent in Pune & Mumbai. Perfect for family gatherings, weekend getaways, and special celebrations.
          </p>
          
          {/* Animated Feature Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {[
              { icon: Check, text: 'Fully furnished' },
              { icon: Shield, text: '24/7 Security' },
              { icon: Star, text: 'Premium amenities' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 bg-white/25 backdrop-blur-md px-6 py-3 rounded-full border-2 border-white/40 hover:bg-white/35 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg"
                style={{ 
                  animation: 'slideInUp 0.6s ease-out',
                  animationDelay: `${idx * 0.2}s`,
                  animationFillMode: 'both'
                }}
              >
                <item.icon className="size-5" />
                <span className="text-base font-semibold drop-shadow">{item.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Button in Hero */}
          <div className="mt-12">
            <button 
              onClick={() => document.getElementById('villas-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="group inline-flex items-center gap-3 bg-white text-[#2d5f3f] px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-white/30 hover:scale-105 transition-all duration-300"
            >
              Explore Villas
              <ArrowLeft className="size-5 rotate-180 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Villa Cards with Stagger Animation */}
      <section id="villas-section" className="px-4 sm:px-6 lg:px-8 py-12 sm:py-20 mx-auto max-w-7xl relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">Choose Your Perfect Villa</h2>
          <p className="text-gray-600 text-lg">Select from our range of luxury accommodations</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {villaTypes.map((villa, index) => (
            <div
              key={villa.id}
              onMouseEnter={() => setHoveredCard(villa.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-white rounded-3xl shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
              style={{ 
                animation: 'fadeInUp 0.6s ease-out',
                animationDelay: `${index * 0.15}s`,
                animationFillMode: 'both'
              }}
            >
              {/* Image with Overlay */}
              <div className="relative h-64 overflow-hidden group">
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                {/* Animated Capacity Badge */}
                <div className={`absolute top-4 right-4 transition-all duration-500 ${hoveredCard === villa.id ? 'scale-110' : 'scale-100'}`}>
                  <div className="bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
                    <Users className="size-4 text-[#2d5f3f]" />
                    <span className="text-sm font-semibold text-gray-900">{villa.capacity}</span>
                  </div>
                </div>

                {/* Animated BHK Badge */}
                <div className={`absolute top-4 left-4 transition-all duration-500 ${hoveredCard === villa.id ? 'scale-110' : 'scale-100'}`}>
                  <div className="bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-4 py-2 rounded-xl shadow-lg">
                    <span className="text-sm font-bold text-white">{villa.bhk}</span>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-[#2d5f3f]/20 transition-opacity duration-300 ${hoveredCard === villa.id ? 'opacity-100' : 'opacity-0'}`} />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                  <h3 className="text-2xl font-bold text-[#2d5f3f] flex items-center gap-2">
                    {villa.name}
                    <Star className="size-5 text-amber-500 fill-amber-500" />
                  </h3>
                  <button
                    onClick={() => handleBookNow(villa)}
                    className="group flex items-center gap-2 bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-5 py-2.5 rounded-lg text-sm font-bold text-white shadow-md hover:shadow-lg hover:shadow-[#2d5f3f]/40 transition-all duration-300 transform hover:scale-105"
                  >
                    <Check className="size-4" />
                    Book Now
                  </button>
                </div>
                
                {/* Animated Price */}
                <div className="mb-5 pb-5 border-b border-gray-200">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] bg-clip-text text-transparent">
                      ₹{villa.price.toLocaleString()}
                    </span>
                    <span className="text-gray-500 text-sm">/ night</span>
                  </div>
                </div>

                {/* Specifications with Icons */}
                <div className="mb-5 p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-100">
                  <div className="space-y-3 text-sm">
                    {[
                      { icon: Bed, text: villa.specifications.bedrooms },
                      { icon: Bath, text: villa.specifications.bathrooms },
                      { icon: Home, text: villa.specifications.area }
                    ].map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-gray-700 group cursor-default">
                        <spec.icon className="size-5 text-[#2d5f3f] transition-transform group-hover:scale-110" />
                        <span className="font-medium">{spec.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features with Checkmarks */}
                <div className="mb-5">
                  <p className="text-sm text-gray-600 mb-3 font-semibold flex items-center gap-2">
                    <Sparkles className="size-4 text-amber-500" />
                    Key Features:
                  </p>
                  <ul className="space-y-2.5">
                    {villa.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 group cursor-default">
                        <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5 transition-transform group-hover:scale-125" />
                        <span className="group-hover:text-[#2d5f3f] transition-colors">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Amenities Pills */}
                <div className="mb-6">
                  <p className="text-sm text-gray-600 mb-3 font-semibold">Amenities:</p>
                  <div className="flex flex-wrap gap-2">
                    {villa.amenities.slice(0, 6).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-gradient-to-r from-[#2d5f3f]/10 to-[#1e4428]/10 text-[#2d5f3f] text-xs rounded-full font-medium border border-[#2d5f3f]/20 hover:bg-[#2d5f3f]/20 transition-all duration-300 cursor-default hover:scale-105"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button with Gradient */}
                <button
                  onClick={() => handleBookNow(villa)}
                  className="group w-full rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 bg-size-200 bg-pos-0 hover:bg-pos-100 px-6 py-4 text-base font-bold text-white shadow-lg hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-500 transform hover:scale-[1.02] relative overflow-hidden"
                  style={{ backgroundSize: '200% 100%' }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    View Details
                    <ArrowLeft className="size-5 rotate-180 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Terms Section with Cards */}
      <section className="bg-gradient-to-br from-white to-amber-50 px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2d5f3f] mb-4 text-center">Booking Information</h2>
          <p className="text-center text-gray-600 mb-10">Everything you need to know before booking</p>
          
          <div className="grid gap-6 sm:grid-cols-2 mb-8">
            <div className="bg-white rounded-2xl p-7 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Check className="size-6 text-[#2d5f3f]" />
                </div>
                What's Included
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {['Fully furnished villa', 'All listed amenities', 'Housekeeping service', 'Power backup', 'Parking space', '24/7 security'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 group cursor-default">
                    <div className="size-2 rounded-full bg-[#2d5f3f] group-hover:scale-150 transition-transform"></div>
                    <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-7 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-red-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <X className="size-6 text-red-600" />
                </div>
                Not Included
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {['Food & beverages', 'Transportation', 'Personal expenses', 'Event decorations', 'Extra housekeeping'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 group cursor-default">
                    <div className="size-2 rounded-full bg-red-500 group-hover:scale-150 transition-transform"></div>
                    <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg border border-blue-100">
            <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
              <Clock className="size-6 text-blue-600" />
              Important Information
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-gray-700">
              {[
                'Security deposit required at check-in (refundable)',
                'Valid ID proof mandatory for all adults',
                'Minimum booking: 1 night',
                'Check-in: 2:00 PM | Check-out: 11:00 AM',
                'Smoking allowed only in outdoor areas',
                'Parties/events require prior approval',
                'Damage to property will be charged',
                'Pets allowed with prior notice',
                'Full refund if cancelled 7+ days before'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 group cursor-default">
                  <Check className="size-4 text-blue-600 flex-shrink-0 mt-0.5 group-hover:scale-125 transition-transform" />
                  <span className="group-hover:text-blue-900 transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>
    </div>
      </section>

      {/* Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .bg-size-200 {
          background-size: 200% 100%;
        }

        .bg-pos-0 {
          background-position: 0% 0%;
        }

        .bg-pos-100 {
          background-position: 100% 0%;
        }
      `}</style>
    </div>
  );
}
