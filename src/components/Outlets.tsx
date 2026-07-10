import React, { useState } from 'react';
import { Search, MapPin, Phone, Clock, Calendar, ExternalLink } from 'lucide-react';


interface OutletsProps {
  onBookTable: (outletName: string) => void;
  selectedCity: string;
}

const OUTLETS_DATA = [
  {
    name: "Bengaluru - MG Road",
    city: "Bengaluru",
    address: "Level 3, Trinity Avenue, MG Road, opposite Metro Station, Bengaluru, Karnataka 560001",
    phone: "+91 80 4930 2011",
    timings: "Lunch: 12:00 PM - 3:30 PM | Dinner: 6:30 PM - 11:00 PM",
    pricing: { vegLunch: 699, nonVegLunch: 799, vegDinner: 799, nonVegDinner: 899 },
    mapUrl: "#"
  },
  {
    name: "Bengaluru - Indiranagar",
    city: "Bengaluru",
    address: "No. 100, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038",
    phone: "+91 80 4930 2012",
    timings: "Lunch: 12:00 PM - 3:30 PM | Dinner: 6:30 PM - 11:00 PM",
    pricing: { vegLunch: 699, nonVegLunch: 799, vegDinner: 799, nonVegDinner: 899 },
    mapUrl: "#"
  },
  {
    name: "Mumbai - Bandra West",
    city: "Mumbai",
    address: "Level 1, Horizon Plaza, Link Road, Bandra West, Mumbai, Maharashtra 400050",
    phone: "+91 22 4920 4011",
    timings: "Lunch: 12:00 PM - 3:30 PM | Dinner: 6:30 PM - 11:00 PM",
    pricing: { vegLunch: 749, nonVegLunch: 849, vegDinner: 849, nonVegDinner: 949 },
    mapUrl: "#"
  },
  {
    name: "Pune - FC Road",
    city: "Pune",
    address: "Shop No. 4, Centriq Mall, Fergusson College Road, Shivajinagar, Pune, Maharashtra 411004",
    phone: "+91 20 4910 3011",
    timings: "Lunch: 12:00 PM - 3:30 PM | Dinner: 6:30 PM - 11:30 PM",
    pricing: { vegLunch: 679, nonVegLunch: 779, vegDinner: 779, nonVegDinner: 879 },
    mapUrl: "#"
  },
  {
    name: "Goa - Panaji",
    city: "Goa",
    address: "Fifth Floor, Caculo Mall, St. Inez Road, Panaji, Goa 403001",
    phone: "+91 832 4940 5011",
    timings: "Lunch: 12:00 PM - 4:00 PM | Dinner: 6:30 PM - 11:30 PM",
    pricing: { vegLunch: 799, nonVegLunch: 899, vegDinner: 899, nonVegDinner: 999 },
    mapUrl: "#"
  }
];

export const Outlets: React.FC<OutletsProps> = ({ onBookTable, selectedCity }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOutlets = OUTLETS_DATA.filter((outlet) => {
    const matchesCity = outlet.city.toLowerCase() === selectedCity.toLowerCase() || selectedCity === 'All';
    const matchesSearch = outlet.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          outlet.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section */}
        <div className="bg-brand-green rounded-3xl p-8 text-white text-left relative overflow-hidden shadow-xl mb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(212,178,111,0.15),transparent_60%)]" />
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-gold text-brand-green-dark text-[10px] font-extrabold uppercase tracking-widest">
              OUTLET LOCATOR
            </span>
            <h1 className="font-heading text-3xl md:text-5xl font-black">Our Outlets & Buffet Pricing</h1>
            <p className="text-brand-gold-light text-xs md:text-sm font-medium leading-relaxed">
              Find a Shree Prasad Bar & Restaurant nearest to you, browse operational timings, view local buffet rates, and secure your table.
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by area, street name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-xs font-semibold"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
            <span>Showing outlets in:</span>
            <span className="bg-brand-green/5 text-brand-green px-3 py-1 rounded-full">{selectedCity}</span>
          </div>
        </div>

        {/* Outlets Listing */}
        {filteredOutlets.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <div className="text-4xl">📍</div>
            <p className="text-gray-400 font-bold text-sm">No outlets found matching "{searchQuery}" in {selectedCity}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredOutlets.map((outlet, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8 flex flex-col justify-between hover:border-brand-green/20 hover:shadow-lg transition-all text-left space-y-6"
              >
                {/* Details */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-heading text-lg md:text-xl font-bold text-gray-900">{outlet.name}</h3>
                      <div className="flex items-start gap-1 text-gray-500 text-xs font-semibold mt-2.5 leading-normal max-w-md">
                        <MapPin size={15} className="text-brand-green shrink-0 mt-0.5" />
                        <span>{outlet.address}</span>
                      </div>
                    </div>
                    <span className="shrink-0 inline-block px-2.5 py-0.5 rounded bg-brand-green/5 border border-brand-green/10 text-brand-green text-[10px] font-extrabold tracking-wider">
                      ACTIVE OUTLET
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-4 text-xs font-semibold text-gray-600 border-t border-b border-gray-50 py-4">
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-brand-green" />
                      <span>{outlet.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-brand-green" />
                      <span className="truncate">{outlet.timings}</span>
                    </div>
                  </div>

                  {/* Buffet Rates Subtable */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block">Buffet Rates (Veg / Non-Veg)</span>
                    <div className="grid grid-cols-2 gap-3 text-xs font-bold text-gray-600">
                      <div className="p-2.5 rounded-lg bg-gray-50/50 border border-gray-100">
                        <span className="text-[9px] text-gray-400 block tracking-wider mb-1 uppercase font-semibold">Veg Feast</span>
                        <div>Lunch: <span className="text-gray-800">₹{outlet.pricing.vegLunch}</span></div>
                        <div>Dinner: <span className="text-gray-800">₹{outlet.pricing.vegDinner}</span></div>
                      </div>
                      
                      <div className="p-2.5 rounded-lg bg-gray-50/50 border border-gray-100">
                        <span className="text-[9px] text-gray-400 block tracking-wider mb-1 uppercase font-semibold">Non-Veg Feast</span>
                        <div>Lunch: <span className="text-gray-800">₹{outlet.pricing.nonVegLunch}</span></div>
                        <div>Dinner: <span className="text-gray-800">₹{outlet.pricing.nonVegDinner}</span></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 pt-3 border-t border-gray-100/60 justify-end">
                  <a
                    href={outlet.mapUrl}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink size={12} />
                  </a>
                  
                  <button
                    onClick={() => onBookTable(outlet.name)}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-heading text-xs font-bold shadow-md shadow-brand-green/10 transition-all hover:scale-[1.02]"
                  >
                    <Calendar size={13} className="text-brand-gold" />
                    <span>Book Table</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
