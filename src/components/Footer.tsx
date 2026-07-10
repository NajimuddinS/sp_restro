import React, { useState } from 'react';
import { LogoFull } from './Logo';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-gray-300 border-t border-slate-800">
      
      {/* Upper Footer: Branding & Newsletter */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 border-b border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Logo and Pitch */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <LogoFull size={42} lightBg={false} />
            <p className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed max-w-md mt-4">
              Shree Prasad Bar & Restaurant is premium hospitality reinvented. Replicating the ultimate table-grill experience with unlimited multi-course buffet feasts, signature cocktails, and unmatched celebration rewards.
            </p>
          </div>

          {/* Newsletter Subscribe */}
          <div className="lg:col-span-6 space-y-3 text-left lg:text-right w-full">
            <span className="block text-xs font-extrabold text-brand-gold uppercase tracking-wider">
              Subscribe to the Feast
            </span>
            <p className="text-gray-400 text-xs font-semibold">Get weekly updates on special food festivals, coupon codes, and Shree Coin multipliers.</p>
            
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 mt-3 lg:justify-end">
                <input
                  type="email"
                  placeholder="Enter email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-semibold focus:outline-none focus:border-brand-gold max-w-xs"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark font-heading text-xs font-black shadow-lg shadow-brand-gold/5 flex items-center justify-center gap-1.5 self-start sm:self-auto"
                >
                  <span>Subscribe</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            ) : (
              <div className="text-xs text-brand-gold font-bold bg-brand-green/10 border border-brand-green/30 p-3 rounded-xl inline-block">
                🎉 Successfully subscribed! Check your inbox for member deals.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Middle Footer: Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-left text-xs font-semibold text-gray-400">
        
        {/* Col 1 */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">Corporate</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-brand-gold transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Our History</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Food Festivals</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Careers at Shree</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Corporate Blogs</a></li>
          </ul>
        </div>

        {/* Col 2 */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">Dining Feast</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-brand-gold transition-colors">Live Table Grill</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Vegetarian Buffet</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Non-Veg Buffet</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Dessert Counter</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Premium Bar List</a></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">Services</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-brand-gold transition-colors">UBQ Delivery (Cart)</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Shree Club Loyalty</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Happiness Gift Cards</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Outdoor Catering</a></li>
            <li><a href="#" className="hover:text-brand-gold transition-colors">Table Reservation</a></li>
          </ul>
        </div>

        {/* Col 4: Contact details */}
        <div className="space-y-4">
          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">Get in Touch</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 leading-normal">
              <MapPin size={15} className="text-brand-gold shrink-0 mt-0.5" />
              <span>Shree Prasad Tower, MG Road, Trinity Junction, Bengaluru, 560001</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={15} className="text-brand-gold" />
              <span>1800 266 2010 (Hotline)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={15} className="text-brand-gold" />
              <span>care@shreeprasad.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Lower Footer: Copyright & Social */}
      <div className="bg-slate-950/60 py-6 border-t border-slate-900/60 text-xs font-semibold text-gray-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Shree Prasad Bar & Restaurant Pvt. Ltd. All rights reserved.</span>
          
          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-slate-800 text-gray-400 hover:text-brand-gold hover:bg-slate-700 transition-all">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-slate-800 text-gray-400 hover:text-brand-gold hover:bg-slate-700 transition-all">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-slate-800 text-gray-400 hover:text-brand-gold hover:bg-slate-700 transition-all">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>


          <div className="flex gap-4">
            <a href="#" className="hover:underline hover:text-gray-400">Terms of Use</a>
            <span>•</span>
            <a href="#" className="hover:underline hover:text-gray-400">Privacy Policy</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
