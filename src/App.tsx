import { useState } from 'react';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { MenuSection } from './components/MenuSection';
import { OrderOnline } from './components/OrderOnline';
import type { CartItem } from './components/OrderOnline';
import { ShreeClub } from './components/ShreeClub';
import { GiftCards } from './components/GiftCards';
import { Outlets } from './components/Outlets';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { Calendar, ShoppingBag, Award, Gift, Sparkles, Star } from 'lucide-react';


function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCity, setSelectedCity] = useState<string>('Bengaluru');
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingOutlet, setBookingOutlet] = useState<string>('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Cart Handlers
  const handleAddToCart = (newItem: Omit<CartItem, 'quantity'>) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === newItem.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...newItem, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === itemId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenBooking = (outletName?: string) => {
    setBookingOutlet(outletName || '');
    setIsBookingOpen(true);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 selection:bg-brand-gold/30">
      
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenBooking={() => handleOpenBooking()}
        onOpenCart={() => setIsCartOpen(true)}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="space-y-0">
            {/* Hero Carousel */}
            <HeroCarousel
              onBookClick={() => handleOpenBooking()}
              onOrderClick={() => setActiveTab('order')}
              onClubClick={() => setActiveTab('club')}
            />

            {/* Quick Action Navigation Grid */}
            <section className="relative z-10 max-w-7xl mx-auto px-4 -mt-20 sm:px-6 lg:px-8">

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-5 rounded-3xl shadow-xl border border-gray-100">
                
                {/* Action 1: Book Table */}
                <button
                  onClick={() => handleOpenBooking()}
                  className="flex flex-col items-center p-4 rounded-2xl hover:bg-brand-green/5 transition-all text-center group border border-dashed border-gray-100 hover:border-brand-green/20"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Calendar size={22} />
                  </div>
                  <span className="font-heading text-sm font-bold text-gray-800 block">Table Reservation</span>
                  <span className="text-[10px] text-gray-400 font-semibold mt-1">Book your buffet slot</span>
                </button>

                {/* Action 2: Order Online */}
                <button
                  onClick={() => setActiveTab('order')}
                  className="flex flex-col items-center p-4 rounded-2xl hover:bg-brand-green/5 transition-all text-center group border border-dashed border-gray-100 hover:border-brand-green/20"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <ShoppingBag size={22} />
                  </div>
                  <span className="font-heading text-sm font-bold text-gray-800 block">UBQ Delivery</span>
                  <span className="text-[10px] text-gray-400 font-semibold mt-1">Feast box at your doorstep</span>
                </button>

                {/* Action 3: Shree Club Rewards */}
                <button
                  onClick={() => setActiveTab('club')}
                  className="flex flex-col items-center p-4 rounded-2xl hover:bg-brand-green/5 transition-all text-center group border border-dashed border-gray-100 hover:border-brand-green/20"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Award size={22} />
                  </div>
                  <span className="font-heading text-sm font-bold text-gray-800 block">Shree Club</span>
                  <span className="text-[10px] text-gray-400 font-semibold mt-1">Loyalty rewards & coins</span>
                </button>

                {/* Action 4: Gift Cards */}
                <button
                  onClick={() => setActiveTab('giftcards')}
                  className="flex flex-col items-center p-4 rounded-2xl hover:bg-brand-green/5 transition-all text-center group border border-dashed border-gray-100 hover:border-brand-green/20"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Gift size={22} />
                  </div>
                  <span className="font-heading text-sm font-bold text-gray-800 block">Happiness Cards</span>
                  <span className="text-[10px] text-gray-400 font-semibold mt-1">Gift unlimited dining</span>
                </button>

              </div>
            </section>

            {/* Menu & Buffet Section */}
            <MenuSection onOrderOnlineClick={() => setActiveTab('order')} />

            {/* Promotional Highlights Section */}
            <section className="py-16 bg-white border-t border-b border-gray-100 overflow-hidden relative">
              <div className="absolute top-1/2 left-[10%] w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl -translate-y-1/2" />
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
                  <span className="text-xs font-extrabold tracking-widest text-brand-gold uppercase">SPECIAL EVENTS</span>
                  <h3 className="font-heading text-2xl md:text-4xl font-extrabold text-gray-900">Why Dine At Shree Prasad?</h3>
                  <p className="text-gray-500 text-xs md:text-sm font-semibold">We offer more than just dining; we deliver memories grilled over coal.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Feature 1 */}
                  <div className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 space-y-4 text-left">
                    <div className="inline-flex p-3 rounded-xl bg-brand-green/5 text-brand-green">
                      <Sparkles size={20} />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-gray-800">Celebrations Made Royal</h4>
                    <p className="text-gray-500 text-xs font-semibold leading-relaxed">
                      Whether it's your birthday or anniversary, our staff hosts a grand celebration complete with complimentary cakes, exclusive lights, and custom live music.
                    </p>
                  </div>

                  {/* Feature 2 */}
                  <div className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 space-y-4 text-left">
                    <div className="inline-flex p-3 rounded-xl bg-brand-green/5 text-brand-green">
                      <Sparkles size={20} />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-gray-800">High-End Custom Grills</h4>
                    <p className="text-gray-500 text-xs font-semibold leading-relaxed">
                      Choose your skewers and marination level. Brush butter, honey, or lemon on chicken, lamb, fish, or paneer skewers sizzling directly at your dining table.
                    </p>
                  </div>

                  {/* Feature 3 */}
                  <div className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 space-y-4 text-left">
                    <div className="inline-flex p-3 rounded-xl bg-brand-green/5 text-brand-green">
                      <Sparkles size={20} />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-gray-800">Decoupled Premium Bar</h4>
                    <p className="text-gray-500 text-xs font-semibold leading-relaxed">
                      Our lounge bars feature signature cocktail blends and aged scotches, paired with live acoustic music performances on select weekdays.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 bg-gray-50/30">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-extrabold tracking-widest text-brand-gold uppercase">GUEST REVIEWS</span>
                  <h3 className="font-heading text-2xl md:text-4xl font-extrabold text-gray-900 mt-1">What Our Diners Say</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: "Rahul S.", review: "Replicating the live grill experience is fantastic. The table starters are incredible, especially the grilled prawns and tandoori paneer. The birthday song from the team was super warm!", rating: 5 },
                    { name: "Meera Nair", review: "The forest green and gold aesthetic at the MG Road branch was extremely beautiful and premium. Great selection of cocktails at the bar to go with the unlimited starters.", rating: 5 },
                    { name: "Anish K.", review: "Excellent place for corporate team outings. The buffet pricing is extremely reasonable given the unlimited appetizers, main course, and kulfis. Shree Club points were instantly credited too.", rating: 5 }
                  ].map((user, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-left space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex gap-0.5 text-yellow-400">
                          {[...Array(user.rating)].map((_, i) => <Star key={i} size={15} className="fill-yellow-400" />)}
                        </div>
                        <p className="text-gray-500 text-xs italic font-semibold leading-normal">
                          "{user.review}"
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-3 border-t border-gray-50">
                        <div className="w-8 h-8 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center font-bold text-xs">
                          {user.name.charAt(0)}
                        </div>
                        <span className="font-bold text-gray-800 text-xs">{user.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'order' && (
          <OrderOnline
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onClearCart={handleClearCart}
            isCartOpen={isCartOpen}
            onCloseCart={() => setIsCartOpen(false)}
          />
        )}

        {activeTab === 'club' && <ShreeClub />}

        {activeTab === 'giftcards' && <GiftCards />}

        {activeTab === 'outlets' && (
          <Outlets
            selectedCity={selectedCity}
            onBookTable={(name) => handleOpenBooking(name)}
          />
        )}
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Global Table Booking Modal Popup */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialLocation={bookingOutlet}
      />

    </div>
  );
}

export default App;
