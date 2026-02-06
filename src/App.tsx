import { Mountain, Menu, ChevronDown, Check, Shield, BookOpen, MapPin, Home, Tent, Backpack, ArrowRight, Instagram, Facebook } from 'lucide-react';
import { HeroSlider } from './components/HeroSlider';
import { PremiumTrekCard, PremiumTrek } from './components/PremiumTrekCard';
import { TourCategoryCard, TourCategory } from './components/TourCategoryCard';
import { FloatingActions } from './components/FloatingActions';
import { FAQAccordion } from './components/FAQAccordion';
import { HeritageWalkCard } from './components/HeritageWalkCard';
import { TrekDetailPage } from './components/TrekDetailPage';
import { BookingPage, BookingData } from './components/BookingPage';
import { TrekCategoriesSection } from './components/TrekCategoriesSection';
import { ToursDestinationsSection } from './components/ToursDestinationsSection';
import { TentRentalPage } from './components/TentRentalPage';
import { RentalBookingPage, RentalBookingData } from './components/RentalBookingPage';
import BudgetToursGroupSection from './components/BudgetToursGroupSection';
import { allTreksData } from './data/all-treks';
import { useState } from 'react';
import VillaBookingPage from './components/VillaPage';

const premiumTreks: PremiumTrek[] = [
  {
    id: '1',
    name: 'Rajgad Fort Trek',
    slug: 'rajgad-fort-trek',
    location: 'Pune, Maharashtra',
    difficulty: 'Medium',
    duration: '1 Day',
    altitude: '1376m',
    images: [
      'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 999,
    originalPrice: 1299,
    nextDate: '22 Sept 2025',
    upcomingDates: ['22 Sept 2025', '29 Sept 2025', '6 Oct 2025', '13 Oct 2025', '20 Oct 2025'],
    badge: 'Best Seller',
    highlight: 'This Weekend',
    rating: 4.8,
    reviews: 120,
  },
  {
    id: '2',
    name: 'Torna Fort Trek',
    slug: 'torna-fort-trek',
    location: 'Pune, Maharashtra',
    difficulty: 'Medium',
    duration: '1 Day',
    altitude: '1403m',
    images: [
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 1099,
    nextDate: '29 Sept 2025',
    upcomingDates: ['29 Sept 2025', '5 Oct 2025', '12 Oct 2025', '19 Oct 2025'],
    badge: 'Monsoon Special',
    rating: 4.7,
    reviews: 98,
  },
  {
    id: '3',
    name: 'Visapur Fort Trek',
    slug: 'visapur-fort-trek',
    location: 'Mumbai, Maharashtra',
    difficulty: 'Easy',
    duration: '1 Day',
    altitude: '1084m',
    images: [
      'https://images.unsplash.com/photo-1758256678477-94a326e7a165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zb29uJTIwd2F0ZXJmYWxsJTIwdHJla3xlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 799,
    nextDate: '15 Sept 2025',
    rating: 4.9,
    reviews: 156,
  },
  {
    id: '4',
    name: 'Lohagad Fort Trek',
    slug: 'lohagad-fort-trek',
    location: 'Pune, Maharashtra',
    difficulty: 'Easy',
    duration: '1 Day',
    altitude: '1050m',
    images: [
      'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 699,
    nextDate: '21 Sept 2025',
    badge: 'Best Seller',
    rating: 4.8,
    reviews: 203,
  },
  {
    id: '5',
    name: 'Andharban Trek',
    slug: 'andharban-trek',
    location: 'Pune, Maharashtra',
    difficulty: 'Medium',
    duration: '1 Day',
    altitude: '600m',
    images: [
      'https://images.unsplash.com/photo-1758256678477-94a326e7a165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zb29uJTIwd2F0ZXJmYWxsJTIwdHJla3xlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 1199,
    nextDate: '5 Oct 2025',
    badge: 'Monsoon Special',
    rating: 4.9,
    reviews: 187,
  },
  {
    id: '6',
    name: 'Kalsubai Trek',
    slug: 'kalsubai-trek',
    location: 'Mumbai, Maharashtra',
    difficulty: 'Hard',
    duration: '1 Day',
    altitude: '1646m',
    images: [
      'https://images.unsplash.com/photo-1668829297425-a3732c217ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YW4lMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzY1NjUzNjE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG1vdW50YWlufGVufDF8fHx8MTc2NTYwNjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 1499,
    originalPrice: 1799,
    nextDate: '12 Oct 2025',
    badge: 'Limited Seats',
    highlight: 'Only 5 seats left',
    rating: 4.9,
    reviews: 142,
  },
  {
    id: '7',
    name: 'Harishchandragad Trek',
    slug: 'harishchandragad-trek',
    location: 'Pune, Maharashtra',
    difficulty: 'Hard',
    duration: '2 Days',
    altitude: '1424m',
    images: [
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG1vdW50YWlufGVufDF8fHx8MTc2NTYwNjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 2299,
    nextDate: '18 Oct 2025',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 176,
  },
  {
    id: '8',
    name: 'Sandhan Valley Trek',
    slug: 'sandhan-valley-trek',
    location: 'Pune, Maharashtra',
    difficulty: 'Hard',
    duration: '2 Days',
    altitude: '1300m',
    images: [
      'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU1NTg1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG1vdW50YWlufGVufDF8fHx8MTc2NTYwNjI0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjUyNzE3NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    price: 2499,
    originalPrice: 2999,
    nextDate: '25 Oct 2025',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 198,
  },
];

const tourCategories: TourCategory[] = [
  {
    id: '1',
    title: 'Himachal Backpacking',
    subtitle: 'From Delhi',
    image: 'https://images.unsplash.com/photo-1709907153050-a668b4473c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hY2hhbCUyMHZhbGxleSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjU2NTM2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tours: [
      'Kasol–Kheerganga',
      'Manali–Solang',
      'Jibhi–Tirthan',
      'Dharamshala–McLeodganj',
      'Spiti Valley',
    ],
    tag: 'Customizable',
  },
  {
    id: '2',
    title: 'Rajasthan Tours',
    subtitle: 'From Delhi',
    image: 'https://images.unsplash.com/photo-1670687174580-c003b4716959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY1NjUzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tours: [
      'Jaipur–Udaipur Heritage Tour',
      'Jodhpur–Jaisalmer Desert Trip',
    ],
    tag: 'Group Friendly',
  },
  {
    id: '3',
    title: 'South India & Coastal Trips',
    departureInfo: 'From Pune & Mumbai',
    image: 'https://images.unsplash.com/photo-1727276883315-53b22b811f43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMGNvYXN0YWx8ZW58MXx8fHwxNzY1NjUzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tours: [
      'Goa',
      'Gokarna–Murudeshwar',
      'Hampi–Badami',
      'Malvan–Tarkarli',
      'Kerala Backwaters',
      'Pondicherry',
      'Adiyogi (Coimbatore)',
    ],
    tag: 'Budget Trips',
  },
];

const heritageWalks = [
  {
    id: '1',
    title: 'Old Pune City Heritage Walk',
    description: 'Explore historic streets, traditional architecture, and cultural landmarks of old Pune.',
    image: 'https://images.unsplash.com/photo-1760034588108-987757454c18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdW5lJTIwaGVyaXRhZ2UlMjBmb3J0fGVufDF8fHx8MTc2NTgxMTk3OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '2',
    title: 'Historical Forts & Landmarks Walk',
    description: 'Visit iconic forts, palaces, and monuments that shaped Pune\'s rich history.',
    image: 'https://images.unsplash.com/photo-1674452388744-2bd706923c6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3J0JTIwdHJlayUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2NTY1MzYxNXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '3',
    title: 'Cultural & Temple Heritage Walk',
    description: 'Discover ancient temples, spiritual sites, and cultural heritage of Pune.',
    image: 'https://images.unsplash.com/photo-1627907022483-98477b83f92a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpYyUyMHRlbXBsZSUyMGluZGlhfGVufDF8fHx8MTc2NTgxMTk3OHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const faqs = [
  {
    question: 'What are the best treks near Pune?',
    answer: 'The best treks near Pune include Rajgad, Torna, Visapur, Lohagad, Andharban, Kalsubai, Harishchandragad, and Sandhan Valley. We organize weekend treks with trained leaders, safety equipment, and transport options.',
  },
  {
    question: 'Do you organize corporate team outings?',
    answer: 'Yes, we specialize in corporate team outings with custom adventure activities, team-building games, treks, and outdoor training sessions. We provide complete packages including transport, meals, and experienced coordinators.',
  },
  {
    question: 'Can we rent tents & camping gear?',
    answer: 'Absolutely! We offer tents (2/3/4 man), sleeping bags, trekking poles, rucksacks, headlamps, camping lights, waterproof covers, and all essential trekking gear on rent in Pune & Mumbai.',
  },
  {
    question: 'Do you arrange school tours and industrial visits?',
    answer: 'Yes, we are specialists in educational tours with safe itineraries for schools and colleges. We organize industrial visits, historical tours, adventure camps, and trekking programs with trained coordinators and complete safety measures.',
  },
  {
    question: 'Which long tour destinations do you provide?',
    answer: 'We organize backpacking trips and group tours to Himachal (Kasol, Manali, Spiti), Rajasthan (Jaipur, Jaisalmer, Udaipur), Goa, Gokarna, Hampi, Tarkarli, Kerala backwaters, Pondicherry, and Adiyogi (Coimbatore) with budget-friendly packages.',
  },
];

export default function App() {
  const [showTreksDropdown, setShowTreksDropdown] = useState(false);
  const [showToursDropdown, setShowToursDropdown] = useState(false);
 const [currentPage, setCurrentPage] = useState<
  'home' 
  | 'trekDetail' 
  | 'booking' 
  | 'tentRental' 
  | 'trekGearRental' 
  | 'villas'
  | 'tourCategory'
  | 'tourBooking'
>('home');

  // ==============================
// STATE DEFINITIONS (MANDATORY)
// ==============================

const [selectedTrek, setSelectedTrek] = useState<any>(null);
const [selectedTourDestination, setSelectedTourDestination] = useState<any>(null);
const [selectedTourCategory, setSelectedTourCategory] = useState<any>(null);
const [selectedTent, setSelectedTent] = useState<any>(null);
const [selectedVilla, setSelectedVilla] = useState<any>(null);

  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  // Handle trek card clicks
  const handleViewDetails = (trekId: string) => {
    const trekData = allTreksData[trekId];
    if (trekData) {
      setSelectedTrek(trekData);
      setCurrentPage('trekDetail');
      window.scrollTo(0, 0);
    } else {
      alert('Trek details coming soon!');
    }
  };
const handleRentCampingGear = () => {
  setCurrentPage('tentRental');
  window.scrollTo(0, 0);
};

const handleRentTrekkingGear = () => {
  setCurrentPage('trekGearRental');
  window.scrollTo(0, 0);
};

const handleViewVillas = () => {
  setCurrentPage('villas');
  window.scrollTo(0, 0);
};

  const handleProceedToPayment = (data: BookingData) => {
    setBookingData(data);
    // Here you would integrate with payment gateway
    alert(`Booking confirmed for ${data.quantity} person(s). Total: ₹${data.totalAmount}`);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedTrek(null);
    window.scrollTo(0, 0);
  };

  // Trek → Booking
const handleTrekBookNow = (trek: any) => {
  setSelectedTrek(trek);
  setSelectedTent(null);
  setSelectedVilla(null);
  setCurrentPage('booking');
  window.scrollTo(0, 0);
};

// Tent → Booking
const handleRentNow = (tent: any) => {
  setSelectedTent(tent);
  setSelectedTrek(null);
  setSelectedVilla(null);
  setCurrentPage('booking');
  window.scrollTo(0, 0);
};

// Villa → Booking
const handleVillaBookNow = (villa: any) => {
  setSelectedVilla(villa);
  setSelectedTrek(null);
  setSelectedTent(null);
  setCurrentPage('booking');
  window.scrollTo(0, 0);
};

// View Tour Category 
const handleViewTourCategory = (destinationId: string) => {
  const category = tourCategories.find(c => c.id === destinationId);
  if (category) {
    setSelectedTourCategory(category);
    setCurrentPage('tourCategory');
    window.scrollTo(0, 0);
  } else {
    alert('Tour details coming soon!');
  }
};

// Book Tour 
const handleTourBookNow = (destinationId: string) => {
  setSelectedTourDestination(destinationId);
  setCurrentPage('tourBooking');
  window.scrollTo(0, 0);
};

  // Show trek detail page
  if (currentPage === 'trekDetail' && selectedTrek) {
    return (
      <TrekDetailPage
        trek={selectedTrek}
       onBookNow={() => handleTrekBookNow(selectedTrek)}
        onClose={handleBackToHome}
      />
    );
  }

  // Show trek booking page
  if (currentPage === 'booking' && selectedTrek) {
    return (
      <BookingPage
        trek={{
          id: selectedTrek.id,
          name: selectedTrek.name,
          location: selectedTrek.location,
          duration: selectedTrek.duration,
          images: selectedTrek.images,
          price: selectedTrek.price,
          selectedDate: selectedTrek.batches[0]?.dates[0]?.date,
        }}
        onBack={() => setCurrentPage('trekDetail')}
        onProceedToPayment={handleProceedToPayment}
      />
    );
  }

  // ---- TOUR CATEGORY PAGE  ----
  if (currentPage === 'tourCategory' && selectedTourCategory) {
    return (
      <div className="min-h-screen bg-[#fdfaf7] p-6">
        <button
          onClick={handleBackToHome}
          className="mb-4 rounded-lg bg-[#2d5f3f] px-4 py-2 text-white"
        >
          ← Back to Home
        </button>

        <TourCategoryCard
          category={selectedTourCategory}
          onExploreTours={() => alert('Show tour list here')}
          onBookNow={() => handleTourBookNow(selectedTourCategory.id)}
        />
      </div>
    );
  }
  
  // ---- TOUR BOOKING PAGE ----
  if (currentPage === 'tourBooking') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfaf7]">
        <h1 className="text-2xl text-[#2d5f3f] mb-4">Tour Booking Page</h1>
        <p className="mb-6">
          Booking for destination: {selectedTourDestination}
        </p>
        <button
          onClick={handleBackToHome}
          className="rounded-lg bg-[#2d5f3f] px-6 py-3 text-white"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Show villas page
if (currentPage === 'villas') {
  return (
    <VillaBookingPage
      onBookNow={handleVillaBookNow}
      onBack={handleBackToHome}
    />
  );
}


  // Show home page
  return (
    <div className="min-h-screen bg-[#fdfaf7]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Mountain className="size-7 sm:size-8 text-[#2d5f3f]" />
              <span className="text-[#2d5f3f] text-base sm:text-lg">Gadvede Trekkers</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <div 
                className="relative"
                onMouseEnter={() => setShowTreksDropdown(true)}
                onMouseLeave={() => setShowTreksDropdown(false)}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-[#2d5f3f] transition-colors text-sm">
                  Treks
                  <ChevronDown className="size-4" />
                </button>
                {showTreksDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f3f3f5] hover:text-[#2d5f3f] transition-colors">
                      Sahyadri Treks
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f3f3f5] hover:text-[#2d5f3f] transition-colors">
                      Himalayan Treks
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f3f3f5] hover:text-[#2d5f3f] transition-colors">
                      Western Ghats
                    </a>
                  </div>
                )}
              </div>

              <div 
                className="relative"
                onMouseEnter={() => setShowToursDropdown(true)}
                onMouseLeave={() => setShowToursDropdown(false)}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-[#2d5f3f] transition-colors text-sm">
                  Tours
                  <ChevronDown className="size-4" />
                </button>
                {showToursDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f3f3f5] hover:text-[#2d5f3f] transition-colors">
                      Backpacking Trips
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f3f3f5] hover:text-[#2d5f3f] transition-colors">
                      Heritage Walks
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f3f3f5] hover:text-[#2d5f3f] transition-colors">
                      Group Tours
                    </a>
                  </div>
                )}
              </div>

              <a href="#rentals" className="text-gray-700 hover:text-[#2d5f3f] transition-colors text-sm">
                Rentals
              </a>
              <a href="#faq" className="text-gray-700 hover:text-[#2d5f3f] transition-colors text-sm">
                FAQ
              </a>
              <button className="rounded-lg bg-[#2d5f3f] px-4 py-2 text-sm text-white hover:bg-[#244d33] transition-colors">
                Book Now
              </button>
            </div>
            
            <button className="md:hidden text-gray-700">
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16">
        <HeroSlider />
      </section>

      {/* SECTION 1: Popular Treks Near Pune & Mumbai */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">Popular Treks Near Pune & Mumbai</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed px-4">
            We organize beginner-friendly, moderate, and challenging Sahyadri treks near Pune and Mumbai every weekend with trained trek leaders and safety support.
          </p>
        </div>

        {/* Trek Cards Grid */}
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
  {premiumTreks.map((trek) => (
    <PremiumTrekCard
      key={trek.id}
      trek={trek}
      onViewDetails={handleViewDetails}
      onBookNow={() => {
        setSelectedTrek(trek);
        setCurrentPage('booking');
        window.scrollTo(0, 0);
      }}
    />
  ))}
</div>


        {/* CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <button className="rounded-lg bg-white border-2 border-[#2d5f3f] px-6 sm:px-8 py-3 text-sm sm:text-base text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white transition-colors inline-flex items-center gap-2 w-full sm:w-auto justify-center">
            View All Upcoming Treks
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>

      {/* SECTION 2: Backpacking Trips & Group Tours */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">
              Backpacking Trips & Group Tours from Pune, Mumbai & Delhi
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
              Travel to India's most loved destinations with curated, budget-friendly itineraries.
            </p>
          </div>

          {/* SECTION 2A: Tour Destinations Across India */}
          <ToursDestinationsSection
            onExploreTours={(id) => {
              setSelectedTourDestination(id);
              setCurrentPage('tourCategory');   // show category page
              window.scrollTo(0, 0);
            }}
            onBookNow={(id) => {
              setSelectedTourDestination(id);
              setCurrentPage('tourBooking');    // go to booking page
              window.scrollTo(0, 0);
            }}
          />


          {/* Tour Category Cards */}
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tourCategories.map((category) => (
              <TourCategoryCard key={category.id} category={category} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 sm:mt-12 text-center">
            <button className="rounded-lg bg-white border-2 border-[#2d5f3f] px-6 sm:px-8 py-3 text-sm sm:text-base text-[#2d5f3f] hover:bg-[#2d5f3f] hover:text-white transition-colors inline-flex items-center gap-2 w-full sm:w-auto justify-center">
              View Tour Itineraries
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: Pune Heritage Walk */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">Pune Heritage Walk</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed px-4">
            Guided heritage walks exploring Pune's historic streets, forts, temples, and cultural landmarks.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {heritageWalks.map((walk) => (
            <HeritageWalkCard key={walk.id} walk={walk} />
          ))}
        </div>
      </section>

      {/* SECTION 4: Adventure Rentals & Outdoor Essentials */}
      <section id="rentals" className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">
              Adventure Rentals & Outdoor Essentials
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base px-4">
              Quality gear and comfortable stays for your adventure needs
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            {/* Tents on Rent */}
            <div className="bg-[#fdfaf7] rounded-xl p-6 sm:p-8 shadow-md">
              <div className="mb-4 size-12 rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#1e4428] flex items-center justify-center">
                <Tent className="size-6 text-white" />
              </div>
              <h3 className="mb-3 text-[#2d5f3f] text-lg sm:text-xl">Tents on Rent</h3>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">Pune & Mumbai</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>2/3/4 man tents</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Sleeping bags</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Camping lights</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Waterproof covers</span>
                </li>
              </ul>
              <button className="w-full rounded-lg bg-[#2d5f3f] px-6 py-2.5 text-sm text-white hover:bg-[#244d33] transition-colors">
                Rent Camping Gear
              </button>
            </div>

            {/* Trekking Gear */}
            <div className="bg-[#fdfaf7] rounded-xl p-6 sm:p-8 shadow-md">
              <div className="mb-4 size-12 rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#1e4428] flex items-center justify-center">
                <Backpack className="size-6 text-white" />
              </div>
              <h3 className="mb-3 text-[#2d5f3f] text-lg sm:text-xl">Trekking Gear on Rent</h3>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">Complete trekking essentials</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Trekking poles</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Rucksacks</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Headlamps</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Safety gear</span>
                </li>
              </ul>
              <button className="w-full rounded-lg bg-[#2d5f3f] px-6 py-2.5 text-sm text-white hover:bg-[#244d33] transition-colors">
                Rent Trekking Gear
              </button>
            </div>

            {/* Villas */}
            <div className="bg-[#fdfaf7] rounded-xl p-6 sm:p-8 shadow-md">
              <div className="mb-4 size-12 rounded-xl bg-gradient-to-br from-[#2d5f3f] to-[#1e4428] flex items-center justify-center">
                <Home className="size-6 text-white" />
              </div>
              <h3 className="mb-3 text-[#2d5f3f] text-lg sm:text-xl">Villas on Rent</h3>
              <p className="text-gray-600 mb-4 text-sm sm:text-base">Near Pune, Lonavala & Alibaug</p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Family trips</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Corporate stays</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>House parties</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
                  <Check className="size-4 text-[#2d5f3f] flex-shrink-0 mt-0.5" />
                  <span>Weekend getaways</span>
                </li>
              </ul>
              <button className="w-full rounded-lg bg-[#2d5f3f] px-6 py-2.5 text-sm text-white hover:bg-[#244d33] transition-colors">
                View Villas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Budget Tours for Groups */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 mx-auto max-w-7xl">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">
            Budget Tours for Schools, Colleges & Corporate Groups
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed px-4">
            Safe, affordable and educational tours with custom itineraries, trained coordinators, and PAN-India destinations.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
            <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <Shield className="size-8 text-[#2d5f3f]" />
            </div>
            <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Safety</h3>
            <p className="text-gray-600 text-sm">Certified leaders & first-aid support</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
            <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <BookOpen className="size-8 text-[#2d5f3f]" />
            </div>
            <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Education</h3>
            <p className="text-gray-600 text-sm">Learning-oriented programs</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
            <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <Check className="size-8 text-[#2d5f3f]" />
            </div>
            <h3 className="text-gray-900 mb-2 text-base sm:text-lg">Custom Planning</h3>
            <p className="text-gray-600 text-sm">Tailored itineraries</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center group hover:shadow-lg transition-all">
            <div className="mb-4 size-16 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
              <MapPin className="size-8 text-[#2d5f3f]" />
            </div>
            <h3 className="text-gray-900 mb-2 text-base sm:text-lg">PAN-India</h3>
            <p className="text-gray-600 text-sm">All major destinations</p>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ */}
      <section id="faq" className="bg-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 sm:mb-12 text-center">
            <h2 className="mb-3 sm:mb-4 text-[#2d5f3f] text-2xl sm:text-3xl">Frequently Asked Questions</h2>
            <p className="text-gray-600 text-sm sm:text-base px-4">
              Find answers to common questions about our treks, tours, and services
            </p>
          </div>

          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* Floating Actions */}
      <FloatingActions />

      {/* Footer */}
      <footer className="bg-[#1a3a52] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Mountain className="size-6 text-white" />
                <span className="text-white">Gadvede Trekkers</span>
              </div>
              <p className="text-white/70 text-sm mb-4">
                Your trusted partner for unforgettable trekking adventures across India
              </p>
              {/* Social Media Icons */}
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/gadvedetrekkers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="size-5" />
                </a>
                <a
                  href="https://facebook.com/gadvedetrekkers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook className="size-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="mb-4 text-white text-base sm:text-lg">Quick Links</h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">All Treks</a></li>
                <li><a href="#" className="hover:text-white transition-colors">All Tours</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Heritage Walks</a></li>
                <li><a href="#rentals" className="hover:text-white transition-colors">Rentals</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-4 text-white text-base sm:text-lg">Services</h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">School Tours</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Corporate Outings</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Camping Gear</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Villa Rentals</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-4 text-white text-base sm:text-lg">Contact Us</h3>
              <ul className="space-y-2 text-sm text-white/70">
                <li>+91 98765 43210</li>
                <li>info@gadvedetrekkers.com</li>
                <li>Pune, Mumbai, Delhi</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 border-t border-white/10 pt-8 text-center">
            <p className="text-xs text-white/50 leading-relaxed mb-4 px-4">
              We organize treks and tours from Pune, Mumbai & Delhi including Sahyadri treks, Himachal backpacking, Rajasthan tours, Goa trips, Gokarna tours, Hampi–Badami trips, Tarkarli water sports, Kerala backwaters, Pondicherry, Adiyogi (Coimbatore), school & college tours, corporate outings, campsites, tent rentals, villa stays and more across India.
            </p>
            <div className="text-sm text-white/60">
              © 2024 Gadvede Trekkers. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function setSelectedVilla(arg0: null) {
  throw new Error('Function not implemented.');
}
