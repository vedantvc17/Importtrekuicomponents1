import { useState } from 'react';
import { Mountain, Calendar, MapPin, Users, Plus, Minus, ChevronLeft, Info } from 'lucide-react';

interface BookingPageProps {
  trek: {
    id: string;
    name: string;
    location: string;
    duration: string;
    images: string[];
    price: number;
    selectedDate?: string;
  };
  onBack?: () => void;
  onProceedToPayment: (bookingData: BookingData) => void;
}

export interface BookingData {
  leadTrekker: {
    fullName: string;
    contactNumber: string;
    whatsappNumber: string;
    email: string;
    city: string;
  };
  travelDate: string;
  quantity: number;
  participants: {
    fullName: string;
    contactNumber: string;
  }[];
  totalAmount: number;
}

export function BookingPage({ trek, onBack, onProceedToPayment }: BookingPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWhatsAppSame, setIsWhatsAppSame] = useState(true);
  
  const [leadTrekker, setLeadTrekker] = useState({
    fullName: '',
    contactNumber: '',
    whatsappNumber: '',
    email: '',
    city: '',
  });

  const [travelDate, setTravelDate] = useState(trek.selectedDate || '');
  
  const [participants, setParticipants] = useState<{ fullName: string; contactNumber: string }[]>([]);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    setQuantity(newQuantity);
    
    const participantCount = newQuantity - 1;
    if (participantCount > participants.length) {
      const newParticipants = [...participants];
      for (let i = participants.length; i < participantCount; i++) {
        newParticipants.push({ fullName: '', contactNumber: '' });
      }
      setParticipants(newParticipants);
    } else {
      setParticipants(participants.slice(0, participantCount));
    }
  };

  const updateParticipant = (index: number, field: 'fullName' | 'contactNumber', value: string) => {
    const updated = [...participants];
    updated[index][field] = value;
    setParticipants(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bookingData: BookingData = {
      leadTrekker: {
        ...leadTrekker,
        whatsappNumber: isWhatsAppSame ? leadTrekker.contactNumber : leadTrekker.whatsappNumber,
      },
      travelDate,
      quantity,
      participants,
      totalAmount: trek.price * quantity,
    };

    onProceedToPayment(bookingData);
  };

  const totalAmount = trek.price * quantity;

  return (
    <div className="min-h-screen bg-[#fdfaf7] py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT SIDE UNCHANGED */}
          <div className="lg:col-span-2">{/* existing form unchanged */}</div>

          {/* RIGHT: SUMMARY + CALCULATION UI */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h2 className="mb-4 text-gray-900">Booking Summary</h2>
              
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Trek</span>
                  <span className="text-gray-900">{trek.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="text-gray-900">{travelDate || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Participants</span>
                  <span className="text-gray-900">{quantity}</span>
                </div>
              </div>

              {/* 🔹 CALCULATION UI (DISPLAY ONLY) */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Base Price</span>
                  <span className="text-gray-900">
                    ₹{(trek.price * quantity).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center text-gray-500">
                  <span className="flex items-center gap-1">
                    Operational Charges
                    <Info size={14} />
                  </span>
                  <span>Included</span>
                </div>

                <div className="flex justify-between items-center text-gray-500">
                  <span className="flex items-center gap-1">
                    Govt. Tax (GST)
                    <Info size={14} />
                  </span>
                  <span>Included</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-6 border-t border-gray-200 mb-6">
                <span className="text-gray-900 font-medium">Total Amount</span>
                <span className="text-2xl font-bold text-green-600">
                  ₹{totalAmount.toLocaleString()}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-4">
                ✔ All charges included • No hidden fees
              </p>

              <button
                onClick={handleSubmit}
                className="hidden lg:block w-full rounded-lg bg-gradient-to-r from-[#2d5f3f] to-[#1e4428] px-6 py-4 text-white hover:shadow-lg transition-all"
              >
                Confirm Trek – ₹{totalAmount.toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
