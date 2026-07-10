import { useState } from 'react';
import { X, Calendar, MapPin, Award, CheckCircle } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLocation?: string;
}

const OUTLETS = [
  { id: 'blr-mg', name: 'Bengaluru - MG Road', city: 'Bengaluru' },
  { id: 'blr-indi', name: 'Bengaluru - Indiranagar', city: 'Bengaluru' },
  { id: 'mum-ban', name: 'Mumbai - Bandra West', city: 'Mumbai' },
  { id: 'pune-fc', name: 'Pune - FC Road', city: 'Pune' },
  { id: 'goa-pan', name: 'Goa - Panaji', city: 'Goa' },
];

const TIME_SLOTS = {
  Lunch: ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM'],
  Dinner: ['6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'],
};

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialLocation }) => {
  const [step, setStep] = useState(1);
  const [selectedOutlet, setSelectedOutlet] = useState(initialLocation || OUTLETS[0].name);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [mealType, setMealType] = useState<'Lunch' | 'Dinner'>('Dinner');
  const [selectedTime, setSelectedTime] = useState('7:30 PM');
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('Casual');
  const [bookingId, setBookingId] = useState('');

  if (!isOpen) return null;

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Generate booking ID and show success
      const randomId = 'SPB-' + Math.floor(100000 + Math.random() * 900000);
      setBookingId(randomId);
      setStep(4);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetForm = () => {
    setStep(1);
    setName('');
    setPhone('');
    setEmail('');
    setOccasion('Casual');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-up border border-gray-100">
        
        {/* Header */}
        <div className="bg-brand-green p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="font-heading text-2xl font-bold">Book a Table</h3>
            <p className="text-brand-gold-light text-xs mt-1">Shree Prasad Bar & Restaurant Buffet Experience</p>
          </div>
          <button 
            onClick={resetForm}
            className="p-1.5 rounded-full bg-brand-green-dark/40 hover:bg-brand-green-dark/70 text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="bg-gray-50 border-b border-gray-100 px-6 py-3 flex justify-between text-xs font-semibold text-gray-500">
          <span className={`${step >= 1 ? 'text-brand-green' : ''}`}>1. Outlet & Date</span>
          <span className={`${step >= 2 ? 'text-brand-green' : ''}`}>2. Time & Guests</span>
          <span className={`${step >= 3 ? 'text-brand-green' : ''}`}>3. Details</span>
          <span className={`${step === 4 ? 'text-brand-green' : ''}`}>4. Confirmed</span>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Outlet</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 text-brand-green" size={18} />
                  <select
                    value={selectedOutlet}
                    onChange={(e) => setSelectedOutlet(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-medium bg-gray-50/50"
                  >
                    {OUTLETS.map((outlet) => (
                      <option key={outlet.id} value={outlet.name}>
                        {outlet.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Choose Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 text-brand-green" size={18} />
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-medium bg-gray-50/50"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              {/* Meal Selector */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2.5">Select Meal</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setMealType('Lunch'); setSelectedTime(TIME_SLOTS.Lunch[0]); }}
                    className={`py-3 rounded-xl font-semibold text-sm border transition-all ${
                      mealType === 'Lunch'
                        ? 'bg-brand-green text-white border-brand-green shadow-md shadow-brand-green/10'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    Lunch Buffet
                  </button>
                  <button
                    onClick={() => { setMealType('Dinner'); setSelectedTime(TIME_SLOTS.Dinner[0]); }}
                    className={`py-3 rounded-xl font-semibold text-sm border transition-all ${
                      mealType === 'Dinner'
                        ? 'bg-brand-green text-white border-brand-green shadow-md shadow-brand-green/10'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    Dinner Buffet
                  </button>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Time Slot</label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS[mealType].map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 rounded-lg text-xs font-semibold border transition-all ${
                        selectedTime === time
                          ? 'bg-brand-gold text-brand-green-dark border-brand-gold font-bold'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Count */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2.5">Number of Guests</label>
                <div className="grid grid-cols-2 gap-4">
                  {/* Adults */}
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-xl bg-gray-50/50">
                    <div>
                      <span className="block text-sm font-bold text-gray-800">Adults</span>
                      <span className="text-[10px] text-gray-500">Ages 12+</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-gray-600 text-lg shadow-sm"
                      >
                        -
                      </button>
                      <span className="font-bold text-gray-800 w-4 text-center">{adults}</span>
                      <button
                        onClick={() => setAdults(adults + 1)}
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-gray-600 text-lg shadow-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Kids */}
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-xl bg-gray-50/50">
                    <div>
                      <span className="block text-sm font-bold text-gray-800">Children</span>
                      <span className="text-[10px] text-gray-500">Ages 5-11</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setKids(Math.max(0, kids - 1))}
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-gray-600 text-lg shadow-sm"
                      >
                        -
                      </button>
                      <span className="font-bold text-gray-800 w-4 text-center">{kids}</span>
                      <button
                        onClick={() => setKids(kids + 1)}
                        className="w-8 h-8 rounded-full bg-white border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold text-gray-600 text-lg shadow-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Celebrating a Special Occasion?</label>
                <div className="grid grid-cols-4 gap-2">
                  {['Casual', 'Birthday', 'Anniversary', 'Corporate'].map((occ) => (
                    <button
                      key={occ}
                      onClick={() => setOccasion(occ)}
                      className={`py-2 px-1 rounded-lg text-xs font-semibold border transition-all ${
                        occasion === occ
                          ? 'bg-brand-gold text-brand-green-dark border-brand-gold font-bold'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
                {occasion !== 'Casual' && (
                  <p className="text-xs text-brand-green font-semibold mt-2 flex items-center gap-1.5">
                    <Award size={14} /> Free complimentary cake on us for your celebration! 🎉
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-4 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600 border-4 border-green-100">
                <CheckCircle size={36} />
              </div>
              <div>
                <h4 className="font-heading text-xl font-bold text-gray-800">Booking Confirmed!</h4>
                <p className="text-gray-500 text-xs mt-1">A confirmation text & email have been sent.</p>
              </div>

              {/* Reservation Receipt Card */}
              <div className="max-w-xs mx-auto border border-dashed border-gray-300 rounded-xl bg-gray-50/50 p-5 text-left text-sm space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-brand-green text-brand-gold text-[10px] font-bold py-1 px-3 rounded-bl-lg">
                  LUNCH/DINNER
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block tracking-wider uppercase font-semibold">Booking ID</span>
                  <span className="font-bold text-gray-800 text-lg">{bookingId}</span>
                </div>
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 pt-2 border-t border-gray-200/60">
                  <div>
                    <span className="text-[9px] text-gray-400 block tracking-wider uppercase">Name</span>
                    <span className="font-bold text-gray-700 text-xs truncate block">{name || 'Guest'}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 block tracking-wider uppercase">Phone</span>
                    <span className="font-bold text-gray-700 text-xs">{phone || '9876543210'}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 block tracking-wider uppercase">Outlet</span>
                    <span className="font-bold text-gray-700 text-xs truncate block">{selectedOutlet}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 block tracking-wider uppercase">Date & Time</span>
                    <span className="font-bold text-gray-700 text-xs truncate block">{selectedDate} @ {selectedTime}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 block tracking-wider uppercase">Guests</span>
                    <span className="font-bold text-gray-700 text-xs">
                      {adults} {adults > 1 ? 'Adults' : 'Adult'}
                      {kids > 0 ? `, ${kids} Child` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 block tracking-wider uppercase">Occasion</span>
                    <span className="font-bold text-gray-700 text-xs text-brand-green">{occasion}</span>
                  </div>
                </div>

                {/* Mock QR Code vector */}
                <div className="pt-3 border-t border-gray-200/60 flex flex-col items-center gap-2">
                  <svg width="80" height="80" viewBox="0 0 100 100" className="border border-gray-200 rounded p-1 bg-white">
                    {/* Corner Squares */}
                    <rect x="10" y="10" width="20" height="20" fill="#0b5e4c" />
                    <rect x="13" y="13" width="14" height="14" fill="#ffffff" />
                    <rect x="16" y="16" width="8" height="8" fill="#0b5e4c" />

                    <rect x="70" y="10" width="20" height="20" fill="#0b5e4c" />
                    <rect x="73" y="13" width="14" height="14" fill="#ffffff" />
                    <rect x="76" y="16" width="8" height="8" fill="#0b5e4c" />

                    <rect x="10" y="70" width="20" height="20" fill="#0b5e4c" />
                    <rect x="13" y="73" width="14" height="14" fill="#ffffff" />
                    <rect x="16" y="76" width="8" height="8" fill="#0b5e4c" />
                    
                    {/* QR Code Noise Blocks */}
                    <rect x="38" y="10" width="6" height="12" fill="#0b5e4c" />
                    <rect x="52" y="16" width="10" height="6" fill="#0b5e4c" />
                    <rect x="44" y="32" width="12" height="12" fill="#0b5e4c" />
                    <rect x="16" y="38" width="6" height="20" fill="#0b5e4c" />
                    <rect x="70" y="38" width="20" height="6" fill="#0b5e4c" />
                    <rect x="76" y="52" width="12" height="12" fill="#0b5e4c" />
                    <rect x="38" y="70" width="18" height="6" fill="#0b5e4c" />
                    <rect x="44" y="82" width="8" height="8" fill="#0b5e4c" />
                    <rect x="70" y="76" width="14" height="14" fill="#0b5e4c" />
                    <rect x="62" y="70" width="6" height="6" fill="#0b5e4c" />
                  </svg>
                  <span className="text-[9px] text-gray-400 font-semibold tracking-widest">SCAN AT RECEPTION</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="bg-gray-50 border-t border-gray-100 p-6 flex justify-between gap-3">
          {step > 1 && step < 4 && (
            <button
              onClick={handlePrevStep}
              className="px-5 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Back
            </button>
          )}

          {step < 4 ? (
            <button
              onClick={handleNextStep}
              disabled={step === 3 && (!name || !phone || !email)}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm text-center transition-all ${
                step === 3 && (!name || !phone || !email)
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-brand-green text-white hover:bg-brand-green-dark shadow-lg shadow-brand-green/20'
              }`}
            >
              {step === 3 ? 'Confirm Booking' : 'Next Step'}
            </button>
          ) : (
            <button
              onClick={resetForm}
              className="w-full py-3 bg-brand-green text-white hover:bg-brand-green-dark rounded-xl font-semibold text-sm transition-colors text-center"
            >
              Close
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
