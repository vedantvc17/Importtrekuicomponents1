import { useState } from 'react';
import { Mountain, Calendar, MapPin, Users, TrendingUp, Clock, Check, X, Download, ChevronRight, Star } from 'lucide-react';
import { FAQAccordion } from './FAQAccordion';
import { motion } from 'motion/react';

interface TrekDetail {
  id: string;
  name: string;
  slug: string;
  location: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  altitude: string;
  trekLength: string;
  endurance: string;
  images: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  overview: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    activities: string[];
  }[];
  batches: {
    month: string;
    dates: {
      date: string;
      status: 'available' | 'limited' | 'soldout';
    }[];
  }[];
  inclusions: string[];
  exclusions: string[];
  thingsToCarry: {
    mandatory: string[];
    optional: string[];
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedTreks: {
    id: string;
    name: string;
    image: string;
    price: number;
  }[];
}

interface TrekDetailPageProps {
  trek: TrekDetail;
  onBookNow: () => void;
  onClose?: () => void;
}

export function TrekDetailPage({ trek, onBookNow, onClose }: TrekDetailPageProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'batches', label: 'Batches' },
    { id: 'inclusion', label: 'Inclusion/Exclusion' },
    { id: 'carry', label: 'Things to Carry' },
    { id: 'faq', label: 'FAQ' },
  ];

  const scrollToTab = (tabId: string) => {
    setActiveTab(tabId);
    const element = document.getElementById(`section-${tabId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf7]">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
            <a href="/" className="hover:text-[#2d5f3f]">Home</a>
            <ChevronRight className="size-4" />
            <a href="/treks" className="hover:text-[#2d5f3f]">All Tours</a>
            <ChevronRight className="size-4" />
            <a href="/treks/maharashtra" className="hover:text-[#2d5f3f]">Treks in Maharashtra</a>
            <ChevronRight className="size-4" />
            <span className="text-gray-900">{trek.name}</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Trek Info */}
            <div className="lg:col-span-2">
              <h1 className="mb-4 text-gray-900">{trek.name}</h1>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="size-5 text-[#2d5f3f]" />
                  <span>{trek.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="size-5 text-[#2d5f3f]" />
                  <span>{trek.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="size-5 fill-amber-400 text-amber-400" />
                  <span className="text-gray-900">{trek.rating}</span>
                  <span className="text-sm text-gray-600">({trek.reviews}+ reviews)</span>
                </div>
              </div>

              {/* Image Gallery */}
              <div className="grid grid-cols-2 gap-4 rounded-xl overflow-hidden">
                <div className="col-span-2 h-96">
                  <img
                    src={trek.images[0]}
                    alt={trek.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {trek.images.slice(1, 3).map((img, i) => (
                  <div key={i} className="h-48">
                    <img
                      src={img}
                      alt={`${trek.name} ${i + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Price Box */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sticky top-4">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    {trek.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">₹{trek.originalPrice}</span>
                    )}
                    <span className="text-3xl text-gray-900">₹{trek.price}</span>
                  </div>
                  <p className="text-sm text-gray-600">per person</p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Check className="size-5 text-green-600" />
                    <span>Instant Confirmation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Check className="size-5 text-green-600" />
                    <span>Best Price Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Check className="size-5 text-green-600" />
                    <span>1000+ Happy Customers</span>
                  </div>
                </div>

                <button
                  onClick={onBookNow}
                  className="w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-4 text-white hover:shadow-lg hover:shadow-[#2d5f3f]/30 transition-all mb-3"
                >
                  Book Now
                </button>
                <button className="w-full rounded-lg border-2 border-gray-200 px-6 py-3 text-gray-700 hover:border-[#2d5f3f] hover:bg-[#2d5f3f]/5 transition-all flex items-center justify-center gap-2">
                  <Download className="size-4" />
                  <span>Download Itinerary (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Tab Navigation */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToTab(tab.id)}
                className={`py-4 text-sm whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#2d5f3f] text-[#2d5f3f]'
                    : 'border-transparent text-gray-600 hover:text-[#2d5f3f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview Section */}
        <section id="section-overview" className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">Overview</h2>
          
          {/* Trek Information Table */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Fort Elevation</p>
              <p className="text-gray-900">{trek.altitude}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Trek Difficulty</p>
              <p className="text-gray-900">{trek.difficulty}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Trek Endurance</p>
              <p className="text-gray-900">{trek.endurance}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Trek Length</p>
              <p className="text-gray-900">{trek.trekLength}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Trek Duration</p>
              <p className="text-gray-900">{trek.duration}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Location</p>
              <p className="text-gray-900">{trek.location}</p>
            </div>
          </div>

          {/* Overview Content */}
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed text-base whitespace-pre-line">
              {trek.overview}
            </p>
          </div>

          {/* Highlights */}
          {trek.highlights && trek.highlights.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-4 text-gray-900">Trek Highlights</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {trek.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="size-5 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Itinerary Section */}
        <section id="section-itinerary" className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">Day-wise Itinerary</h2>
          <div className="space-y-4">
            {trek.itinerary.map((day) => (
              <div key={day.day} className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="mb-3 text-gray-900">
                  Day {day.day}: {day.title}
                </h3>
                <p className="text-gray-700 mb-4">{day.description}</p>
                <ul className="space-y-2">
                  {day.activities.map((activity, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Batches Section */}
        <section id="section-batches" className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">Available Batches</h2>
          <div className="space-y-4">
            {trek.batches.map((batch) => (
              <div key={batch.month} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setExpandedMonth(expandedMonth === batch.month ? null : batch.month)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-gray-900">{batch.month}</h3>
                  <ChevronRight
                    className={`size-5 text-gray-600 transition-transform ${
                      expandedMonth === batch.month ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expandedMonth === batch.month && (
                  <div className="px-6 pb-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {batch.dates.map((d, i) => (
                      <button
                        key={i}
                        className={`px-4 py-3 rounded-lg text-sm border-2 transition-all ${
                          d.status === 'available'
                            ? 'border-[#2d5f3f] text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white'
                            : d.status === 'limited'
                            ? 'border-orange-500 text-orange-700 bg-orange-50'
                            : 'border-gray-300 text-gray-400 cursor-not-allowed'
                        }`}
                        disabled={d.status === 'soldout'}
                      >
                        {d.date}
                        {d.status === 'limited' && <div className="text-xs mt-1">Limited Seats</div>}
                        {d.status === 'soldout' && <div className="text-xs mt-1">Sold Out</div>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Inclusion/Exclusion Section */}
        <section id="section-inclusion" className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">What's Included & Excluded</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="mb-4 text-green-900 flex items-center gap-2">
                <Check className="size-5" />
                Inclusions
              </h3>
              <ul className="space-y-2">
                {trek.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-green-800">
                    <Check className="size-4 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="mb-4 text-red-900 flex items-center gap-2">
                <X className="size-5" />
                Exclusions
              </h3>
              <ul className="space-y-2">
                {trek.exclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-red-800">
                    <X className="size-4 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Things to Carry Section */}
        <section id="section-carry" className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">Things to Carry</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="mb-4 text-gray-900">Mandatory Items</h3>
              <ul className="space-y-2">
                {trek.thingsToCarry.mandatory.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="mb-4 text-gray-900">Optional Items</h3>
              <ul className="space-y-2">
                {trek.thingsToCarry.optional.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600">
                    <span className="text-[#2d5f3f]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="section-faq" className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">Frequently Asked Questions</h2>
          <FAQAccordion faqs={trek.faqs} />
        </section>

        {/* Related Treks */}
        <section className="mb-16">
          <h2 className="mb-6 text-[#2d5f3f]">Other Popular Tours</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trek.relatedTreks.map((related) => (
              <div key={related.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="mb-2 text-gray-900 text-base">{related.name}</h3>
                  <p className="text-lg text-gray-900">₹{related.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-4 md:hidden shadow-lg">
        <div className="flex gap-3">
          <button
            onClick={onBookNow}
            className="flex-1 rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-3 text-white"
          >
            Book Now - ₹{trek.price}
          </button>
          <button className="rounded-lg border-2 border-[#2d5f3f] px-4 py-3 text-[#2d5f3f]">
            <Download className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
