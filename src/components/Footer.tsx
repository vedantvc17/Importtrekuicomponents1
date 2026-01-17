import { Mountain, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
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
              <li>support@gadvedetrekkers.com</li>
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
  );
}
