import { useState } from 'react';
import { GraduationCap, Users, Check, X, ArrowLeft, MapPin, Calendar, Phone, Mail, User, Building2, School, Briefcase } from 'lucide-react';

const tourTypes = [
  {
    id: 'school-tour',
    name: 'School Educational Tour',
    category: 'school',
    groupSize: '30-50 Students',
    price: 3500,
    duration: '3 Days / 2 Nights',
    destination: 'Mahabaleshwar, Maharashtra',
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1519406596751-0a3ccc4937fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    features: [
      'Trained tour coordinators',
      'Educational activities',
      'Safety-first approach',
      'Age-appropriate activities',
      'First-aid trained staff',
      'Parent communication',
    ],
    inclusions: ['Accommodation', 'Meals', 'Transport', 'Entry Fees', 'Tour Guide', 'Travel Insurance'],
    specifications: {
      accommodation: 'Budget hotels with basic amenities',
      meals: '6 Meals (2B + 2L + 2D)',
      transport: 'AC Volvo/Sleeper Bus',
    },
  },
  {
    id: 'college-tour',
    name: 'College Adventure Tour',
    category: 'college',
    groupSize: '40-60 Students',
    price: 5500,
    duration: '4 Days / 3 Nights',
    destination: 'Goa Beaches & Adventure',
    images: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1522661067900-ab829854a57f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1543269865-cbf427effbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    features: [
      'Adventure activities',
      'Beach sports & water activities',
      'DJ night & bonfire',
      'Professional photography',
      'Experienced tour managers',
      '24/7 support team',
    ],
    inclusions: ['Hotel Stay', 'All Meals', 'AC Transport', 'Water Sports', 'Sightseeing', 'DJ & Entertainment'],
    specifications: {
      accommodation: '3-star hotels with modern facilities',
      meals: '9 Meals (3B + 3L + 3D)',
      transport: 'AC Luxury Coach',
    },
  },
  {
    id: 'corporate-tour',
    name: 'Corporate Team Outing',
    category: 'corporate',
    groupSize: '25-100 Employees',
    price: 7500,
    duration: '2 Days / 1 Night',
    destination: 'Lonavala Team Building Resort',
    images: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    features: [
      'Team building activities',
      'Corporate workshops',
      'Conference facilities',
      'Recreation & sports',
      'Professional coordinators',
      'Custom itinerary',
    ],
    inclusions: ['Resort Stay', 'All Meals & Snacks', 'AC Transport', 'Team Activities', 'Conference Room', 'Audio-Visual Equipment'],
    specifications: {
      accommodation: 'Premium resort with conference facilities',
      meals: '4 Meals (1B + 1L + 1D + Tea/Coffee)',
      transport: 'AC Luxury Coaches',
    },
  },
];

export default function BudgetToursPage() {
  const [currentPage, setCurrentPage] = useState('listing');
  const [selectedTour, setSelectedTour] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    designation: '',
    address: '',
    contact: '',
    email: '',
    numberOfParticipants: '',
    tourDate: '',
    specialRequirements: '',
  });

  const handleBookNow = (tour) => {
    setSelectedTour(tour);
    setCurrentPage('booking');
  };

  const handleBack = () => {
    setCurrentPage('listing');
    setSelectedTour(null);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Booking confirmed for ${selectedTour.name}!\n\nOrganization: ${formData.organizationName}\nContact: ${formData.contactPerson}\nEmail: ${formData.email}\nParticipants: ${formData.numberOfParticipants}\nDate: ${formData.tourDate}`;
    alert(message);
  };

  const nextImage = (tourId, totalImages) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [tourId]: ((prev[tourId] || 0) + 1) % totalImages
    }));
  };

  const prevImage = (tourId, totalImages) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [tourId]: ((prev[tourId] || 0) - 1 + totalImages) % totalImages
    }));
  };

  const getCategoryIcon = (category) => {
    if (category === 'school') return <School className="size-5" />;
    if (category === 'college') return <GraduationCap className="size-5" />;
    if (category === 'corporate') return <Briefcase className="size-5" />;
    return <Users className="size-5" />;
  };

  const getCategoryColor = (category) => {
    if (category === 'school') return 'bg-blue-600';
    if (category === 'college') return 'bg-purple-600';
    if (category === 'corporate') return 'bg-orange-600';
    return 'bg-green-600';
  };

  if (currentPage === 'booking' && selectedTour) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm sticky top-0 z-40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 h-16">
              <button onClick={handleBack} className="flex items-center gap-2 text-gray-600 hover:text-green-700">
                <ArrowLeft className="size-5" />
                <span className="text-sm">Back to Tours</span>
              </button>
            </div>
          </div>
        </div>

        <section className="px-4 sm:px-6 lg:px-8 py-12 mx-auto max-w-3xl">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-green-700 mb-2">Complete Your Booking</h1>
              <p className="text-gray-600">Booking: <span className="font-semibold">{selectedTour.name}</span></p>
              <p className="text-sm text-gray-500 mt-1">Rs. {selectedTour.price.toLocaleString()} per person | {selectedTour.duration}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Building2 className="inline size-4 mr-1" />
                  Organization Name *
                </label>
                <input
                  type="text"
                  name="organizationName"
                  required
                  value={formData.organizationName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                  placeholder="Enter school/college/company name"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="inline size-4 mr-1" />
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    required
                    value={formData.contactPerson}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Briefcase className="inline size-4 mr-1" />
                    Designation *
                  </label>
                  <input
                    type="text"
                    name="designation"
                    required
                    value={formData.designation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                    placeholder="Teacher/HOD/HR"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline size-4 mr-1" />
                  Address *
                </label>
                <textarea
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none resize-none"
                  placeholder="Complete address"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="inline size-4 mr-1" />
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    name="contact"
                    required
                    value={formData.contact}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="inline size-4 mr-1" />
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="inline size-4 mr-1" />
                  Number of Participants *
                </label>
                <input
                  type="number"
                  name="numberOfParticipants"
                  required
                  min="1"
                  value={formData.numberOfParticipants}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                  placeholder="Enter number"
                />
                <p className="text-xs text-gray-500 mt-1">Group size: {selectedTour.groupSize}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline size-4 mr-1" />
                  Tour Date *
                </label>
                <input
                  type="date"
                  name="tourDate"
                  required
                  value={formData.tourDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requirements (Optional)
                </label>
                <textarea
                  name="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none resize-none"
                  placeholder="Any dietary, medical or custom requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 text-base font-semibold text-white hover:shadow-lg transition-all"
              >
                Submit Booking Request
              </button>

              <p className="text-xs text-gray-500 text-center">
                Our team will contact you within 24 hours.
              </p>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-green-600 to-green-800 text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-white/10">
            <GraduationCap className="size-8" />
          </div>
          <h1 className="mb-4 text-3xl sm:text-4xl font-bold">Budget Tours for Groups</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-sm sm:text-base">
            Safe, affordable and educational tours for Schools, Colleges and Corporate Groups with custom itineraries and trained coordinators.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Trained coordinators</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Custom itineraries</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <span>Safety first</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tourTypes.map((tour) => {
            const currentIdx = currentImageIndex[tour.id] || 0;
            return (
              <div key={tour.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                <div className="relative h-56 overflow-hidden group">
                  <img
                    src={tour.images[currentIdx]}
                    alt={tour.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <button
                    onClick={() => prevImage(tour.id, tour.images.length)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowLeft className="size-4 text-gray-900" />
                  </button>
                  <button
                    onClick={() => nextImage(tour.id, tour.images.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowLeft className="size-4 text-gray-900 rotate-180" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 px-3 py-1 rounded-full text-white text-xs">
                    {currentIdx + 1} / {tour.images.length}
                  </div>
                  
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/95 px-3 py-2 rounded-lg shadow-lg flex items-center gap-2">
                      <Users className="size-4 text-green-600" />
                      <span className="text-sm font-medium text-gray-900">{tour.groupSize}</span>
                    </div>
                  </div>

                  <div className="absolute top-4 left-4">
                    <div className={`${getCategoryColor(tour.category)} px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2`}>
                      {getCategoryIcon(tour.category)}
                      <span className="text-sm font-semibold text-white capitalize">{tour.category}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-green-700 mb-2">{tour.name}</h3>
                  
                  <div className="flex items-start gap-2 mb-2 text-sm text-gray-600">
                    <MapPin className="size-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{tour.destination}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                    <Calendar className="size-4 text-green-600" />
                    <span>{tour.duration}</span>
                  </div>
                  
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-gray-900">Rs. {tour.price.toLocaleString()}</span>
                      <span className="text-gray-500 text-sm">/ person</span>
                    </div>
                  </div>

                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-2 font-medium">Package Details:</p>
                    <div className="space-y-1 text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span>Stay:</span>
                        <span className="font-medium">{tour.specifications.accommodation}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Meals:</span>
                        <span className="font-medium">{tour.specifications.meals}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transport:</span>
                        <span className="font-medium">{tour.specifications.transport}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-3 font-medium">Highlights:</p>
                    <ul className="space-y-2">
                      {tour.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <Check className="size-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-3 font-medium">Includes:</p>
                    <div className="flex flex-wrap gap-2">
                      {tour.inclusions.slice(0, 4).map((inclusion, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                          {inclusion}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookNow(tour)}
                    className="w-full rounded-lg bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 text-sm font-semibold text-white hover:shadow-lg transition-all"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Terms and Conditions</h2>
          
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Check className="size-5 text-green-600" />
                Included
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Accommodation as per itinerary</li>
                <li>All meals mentioned</li>
                <li>AC transportation</li>
                <li>Entry fees and permits</li>
                <li>Tour coordinator</li>
                <li>Travel insurance</li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <X className="size-5 text-red-600" />
                Not Included
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Personal expenses</li>
                <li>Additional meals</li>
                <li>Optional activities</li>
                <li>Tips and gratuities</li>
                <li>Medical expenses</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Info</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>Minimum group: 25 participants</li>
              <li>Book 30 days in advance</li>
              <li>50% advance, balance 7 days before</li>
              <li>Valid ID required for all</li>
              <li>Parental consent for minors</li>
              <li>Cancellation: 50% refund if 15+ days notice</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}