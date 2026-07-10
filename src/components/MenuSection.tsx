import React, { useState } from 'react';
import { Flame, Star, Coffee } from 'lucide-react';


interface MenuSectionProps {
  onOrderOnlineClick: () => void;
}

const MENU_CATEGORIES = {
  Starters: [
    { name: "Cajun Spiced Potatoes", desc: "Crispy fried baby potatoes tossed in our signature Cajun spice mix and creamy mayo.", rating: 4.8, isVeg: true },
    { name: "Shree Prasad Paneer Tikka", desc: "Succulent cottage cheese cubes marinated in yogurt and yellow spices, grilled on charcoal skewers.", rating: 4.9, isVeg: true },
    { name: "Crispy Corn Pepper Fry", desc: "Sweet corn kernels battered, deep fried, and tossed with diced peppers and spring onions.", rating: 4.7, isVeg: true },
    { name: "Tandoori Chicken Tangdi", desc: "Juicy chicken drumsticks marinated in a rich tandoori paste, cooked over live coals.", rating: 4.9, isVeg: false },
    { name: "Coastal Grill Prawns", desc: "Fresh tiger prawns marinated in a Mangalorean garlic spice blend, seared on table grills.", rating: 4.9, isVeg: false },
    { name: "Mutton Seekh Kebab", desc: "Minced lamb blended with exotic spices and herbs, cooked to perfection on skewers.", rating: 4.8, isVeg: false },
  ],
  "Main Course": [
    { name: "Paneer Butter Masala", desc: "Cottage cheese cubes simmered in a rich, buttery tomato cashew gravy.", rating: 4.6, isVeg: true },
    { name: "Dal Makhani", desc: "Slow-cooked black lentils in creamy butter, simmered overnight on low charcoal fire.", rating: 4.7, isVeg: true },
    { name: "Nizami Subz Biryani", desc: "Fragrant basmati rice layered with garden fresh vegetables and aromatic spices.", rating: 4.5, isVeg: true },
    { name: "Shree Prasad Butter Chicken", desc: "Boneless shredded tandoori chicken cooked in our legendary sweet-savory tomato gravy.", rating: 4.9, isVeg: false },
    { name: "Goan Fish Curry", desc: "Traditional cod fillets cooked in a rich, tangy coconut milk and tamarind curry.", rating: 4.8, isVeg: false },
    { name: "Shahi Mutton Rogan Josh", desc: "Tender lamb pieces cooked in a rich Kashmiri gravy flavored with dry ginger and fennel.", rating: 4.7, isVeg: false },
  ],
  Desserts: [
    { name: "Angoori Gulab Jamun", desc: "Mini golden dumplings soaked in saffron-scented sugar syrup, served warm.", rating: 4.9, isVeg: true },
    { name: "Shree Double Ka Meetha", desc: "Royal bread pudding soaked in condensed milk (rabri) and garnished with dry fruits.", rating: 4.8, isVeg: true },
    { name: "Chocolate Lava Brownie", desc: "Warm chocolate fudge brownie with a gooey molten lava center, topped with walnuts.", rating: 4.9, isVeg: true },
    { name: "Kulfi Nation Specials", desc: "Assorted artisanal stick kulfis: Malai, Kesar Pista, Mango, and Paan flavor.", rating: 4.9, isVeg: true },
  ],
  "Bar Specials": [
    { name: "The Golden Knot G&T", desc: "Premium dry gin infused with turmeric-honey syrup, tonic water, and gold flake garnish.", rating: 4.9, isVeg: true },
    { name: "Mangalorean Spiced Toddy", desc: "Traditional dark rum mixed with local warm spices, jaggery water, and hot apple cider.", rating: 4.8, isVeg: true },
    { name: "Clover Green Mojito", desc: "White rum muddled with fresh mint, lime slices, cucumber juice, and a splash of soda.", rating: 4.7, isVeg: true },
    { name: "Shree Prasad Lassi (Mocktail)", desc: "Thick sweet yogurt blend with saffron, almonds, pistachios, and silver leaf foil.", rating: 4.9, isVeg: true },
  ]
};

const BUFFET_PRICING = {
  Weekday: { vegLunch: 699, nonVegLunch: 799, vegDinner: 799, nonVegDinner: 899 },
  Weekend: { vegLunch: 799, nonVegLunch: 899, vegDinner: 899, nonVegDinner: 999 }
};

export const MenuSection: React.FC<MenuSectionProps> = ({ onOrderOnlineClick }) => {
  const [activeCategory, setActiveCategory] = useState<'Starters' | 'Main Course' | 'Desserts' | 'Bar Specials'>('Starters');
  const [pricingDay, setPricingDay] = useState<'Weekday' | 'Weekend'>('Weekday');

  return (
    <section className="py-16 md:py-24 bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-extrabold tracking-widest text-brand-gold uppercase">OUR FEAST</span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Explore Our Grand Buffet Menu
          </h2>
          <p className="text-gray-500 text-sm md:text-base font-medium">
            From sizzling hot skewers right on your table grill to a majestic main course spread and custom bar cocktails.
          </p>
        </div>

        {/* Grid: Buffet Pricing & Menu Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Buffet Pricing Card (Left 4 Cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
            <div className="bg-brand-green p-6 text-white text-left">
              <span className="inline-block px-2.5 py-0.5 rounded bg-brand-gold text-brand-green-dark text-[10px] font-extrabold tracking-wider mb-2">
                UNLIMITED BUFFET RATES
              </span>
              <h3 className="font-heading text-2xl font-bold">Eat Till You Drop</h3>
              <p className="text-brand-gold-light text-xs mt-1">Inclusive of starters on table grill, main course & desserts.</p>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Day Toggle */}
              <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl">
                <button
                  onClick={() => setPricingDay('Weekday')}
                  className={`py-2 rounded-lg text-xs font-bold transition-all ${
                    pricingDay === 'Weekday' ? 'bg-white text-brand-green shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Mon - Sat (Weekday)
                </button>
                <button
                  onClick={() => setPricingDay('Weekend')}
                  className={`py-2 rounded-lg text-xs font-bold transition-all ${
                    pricingDay === 'Weekend' ? 'bg-white text-brand-green shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Sunday (Weekend)
                </button>
              </div>

              {/* Price Details */}
              <div className="space-y-4">
                {/* Vegetarian Buffet */}
                <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 text-left flex justify-between items-center">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                      <span className="w-2.5 h-2.5 border-2 border-green-600 p-[1px] flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-green-600" /></span>
                      VEG BUFFET
                    </span>
                    <div className="mt-2 text-xs text-gray-400 font-semibold space-y-0.5">
                      <div>Lunch: <span className="text-gray-700 font-bold">₹{BUFFET_PRICING[pricingDay].vegLunch}*</span></div>
                      <div>Dinner: <span className="text-gray-700 font-bold">₹{BUFFET_PRICING[pricingDay].vegDinner}*</span></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 block font-semibold">STARTS FROM</span>
                    <span className="font-heading text-2xl font-black text-brand-green">₹{BUFFET_PRICING[pricingDay].vegLunch}</span>
                    <span className="text-[9px] text-gray-400 block font-semibold">*Taxes applicable</span>
                  </div>
                </div>

                {/* Non-Vegetarian Buffet */}
                <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 text-left flex justify-between items-center">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                      <span className="w-2.5 h-2.5 border-2 border-red-600 p-[1px] flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-red-600" /></span>
                      NON-VEG BUFFET
                    </span>
                    <div className="mt-2 text-xs text-gray-400 font-semibold space-y-0.5">
                      <div>Lunch: <span className="text-gray-700 font-bold">₹{BUFFET_PRICING[pricingDay].nonVegLunch}*</span></div>
                      <div>Dinner: <span className="text-gray-700 font-bold">₹{BUFFET_PRICING[pricingDay].nonVegDinner}*</span></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 block font-semibold">STARTS FROM</span>
                    <span className="font-heading text-2xl font-black text-brand-green">₹{BUFFET_PRICING[pricingDay].nonVegLunch}</span>
                    <span className="text-[9px] text-gray-400 block font-semibold">*Taxes applicable</span>
                  </div>
                </div>
              </div>

              {/* Extra Perks info */}
              <div className="p-4 rounded-xl bg-brand-gold/10 text-left border border-brand-gold/20 flex gap-3">
                <Flame className="text-brand-gold-dark shrink-0" size={18} />
                <div className="text-xs">
                  <span className="font-bold text-brand-green-dark block mb-0.5">Table-Grill Included!</span>
                  <span className="text-gray-600 leading-normal">Live charcoal skewers are fitted inside your table for custom grilling right at your seat.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Explorer (Right 8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Category Select tabs */}
            <div className="flex border-b border-gray-200 overflow-x-auto pb-px scrollbar-none gap-2">
              {(Object.keys(MENU_CATEGORIES) as Array<keyof typeof MENU_CATEGORIES>).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`py-3 px-6 text-sm font-bold border-b-2 whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? 'border-brand-green text-brand-green font-extrabold'
                      : 'border-transparent text-gray-500 hover:text-brand-green'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MENU_CATEGORIES[activeCategory].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:border-brand-green/20 hover:shadow-lg transition-all group flex flex-col justify-between"
                >
                  <div>
                    {/* Badge and Rating */}
                    <div className="flex justify-between items-center mb-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded ${
                        item.isVeg 
                          ? 'bg-green-50 text-green-700 border border-green-200' 
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {item.isVeg ? 'VEG' : 'NON-VEG'}
                      </span>

                      <span className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-gray-50 px-2 py-0.5 rounded-full">
                        <Star className="text-yellow-400 fill-yellow-400" size={13} />
                        {item.rating}
                      </span>
                    </div>

                    <h4 className="font-heading text-lg font-bold text-gray-900 group-hover:text-brand-green transition-colors text-left">
                      {item.name}
                    </h4>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed text-left mt-2 mb-4">
                      {item.desc}
                    </p>
                  </div>

                  {/* Quick Order shortcut */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-100/60 mt-auto">
                    <span className="text-[10px] text-gray-400 font-bold">POPULAR CHOICE</span>
                    <button
                      onClick={onOrderOnlineClick}
                      className="text-xs font-bold text-brand-green hover:text-brand-green-dark hover:underline flex items-center gap-1"
                    >
                      <span>Order Delivery</span> &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* View Full Menu CTA */}
            <div className="p-8 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-dark text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_50%,rgba(212,178,111,0.1),transparent_50%)]" />
              <div className="text-left space-y-1.5 relative z-10">
                <span className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-brand-gold uppercase">
                  <Coffee size={12} /> Shree Prasad Catering
                </span>
                <h4 className="font-heading text-2xl font-bold">Hosting a Party at Home?</h4>
                <p className="text-brand-gold-light text-xs font-medium max-w-lg">Get our premium starters and main course boxes catering up to 50+ guests. Freshly grilled, hot and delivered.</p>
              </div>
              <button
                onClick={onOrderOnlineClick}
                className="px-6 py-3 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark font-heading text-xs font-black shadow-lg transition-all relative z-10 shrink-0"
              >
                Order Party Box
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
