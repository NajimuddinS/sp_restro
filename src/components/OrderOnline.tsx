import React, { useState } from 'react';
import { ShoppingCart, Star, Plus, Minus, X, MapPin, ChevronRight, CheckCircle } from 'lucide-react';


export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  isVeg: boolean;
}

interface OrderOnlineProps {
  cartItems: CartItem[];
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  isCartOpen: boolean;
  onCloseCart: () => void;
}

const DELIVERY_MENU = {
  "Buffet Boxes": [
    { id: "box-veg", name: "Shree Prasad Veg Feast Box", price: 899, desc: "Portions of Paneer Tikka, Cajun Potatoes, Veg Seekh Kebab, Paneer Butter Masala, Dal Makhani, Veg Biryani, Butter Naans, and 8 Angoori Gulab Jamuns.", isVeg: true, rating: 4.9 },
    { id: "box-nonveg", name: "Shree Prasad Non-Veg Feast Box", price: 999, desc: "Portions of Coastal Prawns, Chicken Tangdi, Mutton Seekh, Butter Chicken, Dal Makhani, Chicken Biryani, Butter Naans, and 8 Angoori Gulab Jamuns.", isVeg: false, rating: 4.9 },
  ],
  "Catering Combos": [
    { id: "combo-veg", name: "Biryani & Kebab Combo (Veg)", price: 349, desc: "Single serve Veg Biryani, 4 pcs Paneer Tikka, Cajun Potatoes, and 4 pcs Angoori Gulab Jamun.", isVeg: true, rating: 4.8 },
    { id: "combo-nonveg", name: "Biryani & Kebab Combo (Non-Veg)", price: 399, desc: "Single serve Chicken Biryani, 2 pcs Chicken Drumsticks, 4 pcs Fish Tikka, and 4 pcs Angoori Gulab Jamun.", isVeg: false, rating: 4.8 },
  ],
  "A La Carte": [
    { id: "al-cajun", name: "Classic Cajun Spiced Potatoes", price: 199, desc: "Our legendary crispy potatoes topped with Cajun seasoning cream sauce.", isVeg: true, rating: 4.9 },
    { id: "al-paneer", name: "Paneer Tikka (6 Pcs)", price: 249, desc: "Charcoal grilled paneer cubes marinated in rich tandoori spices.", isVeg: true, rating: 4.7 },
    { id: "al-tangdi", name: "Chicken Tangdi Kebab (4 Pcs)", price: 299, desc: "Juicy chicken legs marinated in yogurt and yellow spices, grilled.", isVeg: false, rating: 4.8 },
    { id: "al-prawns", name: "Garlic Butter Grilled Prawns", price: 329, desc: "Tiger prawns grilled in lemon garlic butter and green herbs.", isVeg: false, rating: 4.9 },
    { id: "al-butterch", name: "Butter Chicken with 2 Naan", price: 319, desc: "Creamy butter chicken gravy served alongside two hot butter naans.", isVeg: false, rating: 4.8 },
  ],
  "Desserts & Drinks": [
    { id: "des-jamun", name: "Angoori Gulab Jamun (12 Pcs)", price: 149, desc: "Soft mini flour dumplings soaked in hot cardamon flavored sugar syrup.", isVeg: true, rating: 4.9 },
    { id: "des-kulfi", name: "Assorted Kulfi Box (Pack of 3)", price: 179, desc: "Traditional stick kulfis in Malai, Pista, and Paan flavors.", isVeg: true, rating: 4.8 },
    { id: "drk-lassi", name: "Saffron Dry Fruit Lassi", price: 99, desc: "Rich and creamy sweet yogurt blended with saffron extract and dry fruits.", isVeg: true, rating: 4.7 },
  ]
};

export const OrderOnline: React.FC<OrderOnlineProps> = ({
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onClearCart,
  isCartOpen,
  onCloseCart,
}) => {
  const [activeCategory, setActiveCategory] = useState<keyof typeof DELIVERY_MENU>("Buffet Boxes");
  const [checkoutStep, setCheckoutStep] = useState<'browsing' | 'details' | 'success'>('browsing');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% GST
  const deliveryFee = subtotal > 500 ? 0 : 49;
  const total = subtotal + tax + deliveryFee;

  const handleCheckout = () => {
    setCheckoutStep('details');
  };

  const handlePlaceOrder = () => {
    setCheckoutStep('success');
    onClearCart();
  };

  const resetOrderFlow = () => {
    setCheckoutStep('browsing');
    onCloseCart();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section */}
        <div className="bg-brand-green rounded-3xl p-8 text-white text-left relative overflow-hidden shadow-xl mb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,178,111,0.15),transparent_60%)]" />
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-gold text-brand-green-dark text-[10px] font-extrabold uppercase tracking-widest">
              UBQ DELIVERY BY SHREE PRASAD
            </span>
            <h1 className="font-heading text-3xl md:text-5xl font-black">Buffet Box Delivered Hot</h1>
            <p className="text-brand-gold-light text-xs md:text-sm font-medium leading-relaxed">
              Order our signature multi-tier buffet boxes packed with charcoal grilled appetizers, rich main courses, bread, and signature desserts. Serves 1-4 people.
            </p>
            <div className="pt-2 text-xs font-semibold text-gray-300 flex items-center gap-2">
              <span>⚡ Free Delivery on orders above ₹500</span>
              <span>•</span>
              <span>🕒 Delivered in 40 minutes</span>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Menu Browsing Section (Left 8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Category selection */}
            <div className="flex border-b border-gray-200 overflow-x-auto pb-px scrollbar-none gap-2 sticky top-[73px] bg-gray-50 z-30 py-2">
              {(Object.keys(DELIVERY_MENU) as Array<keyof typeof DELIVERY_MENU>).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`py-3 px-5 text-xs font-extrabold border-b-2 whitespace-nowrap transition-all rounded-lg ${
                    activeCategory === cat
                      ? 'bg-brand-green text-white border-brand-green'
                      : 'bg-white text-gray-600 border-gray-200 hover:text-brand-green shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DELIVERY_MENU[activeCategory].map((item) => {
                const cartItem = cartItems.find((ci) => ci.id === item.id);
                return (
                  <div
                    key={item.id}
                    className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Badge / Rating */}
                      <div className="flex justify-between items-center mb-3">
                        <span className={`inline-flex items-center gap-1 text-[9px] font-extrabold px-2 py-0.5 rounded ${
                          item.isVeg 
                            ? 'bg-green-50 text-green-700 border border-green-200' 
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          {item.isVeg ? 'VEG' : 'NON-VEG'}
                        </span>

                        <span className="flex items-center gap-0.5 text-xs font-bold text-gray-700 bg-gray-50 px-2 py-0.5 rounded-full">
                          <Star className="text-yellow-400 fill-yellow-400" size={12} />
                          {item.rating}
                        </span>
                      </div>

                      <h4 className="font-heading text-base font-bold text-gray-900 text-left">
                        {item.name}
                      </h4>
                      <p className="text-gray-500 text-xs font-medium leading-relaxed text-left mt-1.5 mb-4">
                        {item.desc}
                      </p>
                    </div>

                    {/* Price and Add CTA */}
                    <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                      <span className="font-heading text-lg font-black text-gray-800">
                        ₹{item.price}
                      </span>
                      
                      {cartItem ? (
                        <div className="flex items-center gap-2 border border-brand-green rounded-full bg-brand-green/5 py-1 px-3">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="text-brand-green hover:bg-brand-green/10 rounded p-0.5"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-bold text-xs text-brand-green w-4 text-center">{cartItem.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="text-brand-green hover:bg-brand-green/10 rounded p-0.5"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart({ id: item.id, name: item.name, price: item.price, isVeg: item.isVeg })}
                          className="flex items-center gap-1 py-1.5 px-4 rounded-full bg-brand-green text-white hover:bg-brand-green-dark text-xs font-extrabold shadow-sm transition-all"
                        >
                          <Plus size={13} />
                          <span>ADD</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Persistent Cart Summary (Right 4 Cols) */}
          <div className="hidden lg:block lg:col-span-4 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-24">
            <h3 className="font-heading text-lg font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-2">
              <ShoppingCart size={18} className="text-brand-green" />
              <span>Your Delivery Cart</span>
            </h3>

            {cartItems.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <div className="text-3xl text-gray-300">🛒</div>
                <p className="text-gray-400 text-sm font-semibold">Your cart is empty.</p>
                <p className="text-gray-400 text-xs font-medium">Add some items from the menu to satisfy your cravings.</p>
              </div>
            ) : (
              <div className="space-y-6 pt-4">
                {/* Cart Items List */}
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center gap-2 text-sm pb-3 border-b border-gray-50">
                      <div className="text-left max-w-[60%]">
                        <span className="font-bold text-gray-800 line-clamp-1">{item.name}</span>
                        <span className="text-xs text-gray-400 font-semibold">₹{item.price} each</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="text-gray-500 hover:bg-gray-100 rounded border border-gray-200 p-1"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-bold text-xs text-gray-800">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="text-gray-500 hover:bg-100 rounded border border-gray-200 p-1"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-bold text-gray-700 w-12 text-right">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Subtotals */}
                <div className="border-t border-gray-100 pt-4 space-y-2 text-xs font-semibold text-gray-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-gray-700">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span className="text-gray-700">₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Partner Fee</span>
                    <span className="text-gray-700">
                      {deliveryFee === 0 ? <span className="text-green-600">FREE</span> : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-900 border-t border-gray-100 pt-3">
                    <span>Grand Total</span>
                    <span className="text-brand-green font-black">₹{total.toFixed(0)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-brand-green hover:bg-brand-green-dark text-white rounded-xl font-heading text-sm font-bold shadow-lg shadow-brand-green/20 transition-all flex items-center justify-center gap-1"
                >
                  <span>Checkout</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Slide-out Mobile Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm lg:hidden">
          <div className="w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl animate-slide-left">
            {/* Header */}
            <div className="bg-brand-green p-6 text-white flex justify-between items-center">
              <h3 className="font-heading text-lg font-bold flex items-center gap-2">
                <ShoppingCart size={18} />
                <span>Your Delivery Cart</span>
              </h3>
              <button onClick={onCloseCart} className="p-1 rounded-full hover:bg-brand-green-dark text-white">
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="py-24 text-center space-y-3">
                  <div className="text-4xl">🛒</div>
                  <p className="text-gray-400 font-bold">Your cart is empty.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-2 text-sm pb-3 border-b border-gray-50">
                    <div className="text-left">
                      <span className="font-bold text-gray-800 block">{item.name}</span>
                      <span className="text-xs text-gray-400">₹{item.price} each</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-gray-500 hover:bg-gray-50 rounded border border-gray-200 p-1"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-bold text-xs text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-gray-500 hover:bg-gray-50 rounded border border-gray-200 p-1"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-bold text-gray-700 w-12 text-right">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Calculations & Button */}
            {cartItems.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                <div className="space-y-2 text-xs font-semibold text-gray-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span>₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery partner fee</span>
                    <span>{deliveryFee === 0 ? <span className="text-green-600 font-bold">FREE</span> : `₹${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-900 border-t border-gray-100 pt-3">
                    <span>Total Amount</span>
                    <span className="text-brand-green font-black">₹{total.toFixed(0)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-brand-green hover:bg-brand-green-dark text-white rounded-xl font-heading text-sm font-bold shadow-lg shadow-brand-green/20"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Wizard Overlay Modal (For Address/Payment) */}
      {checkoutStep === 'details' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Header */}
            <div className="bg-brand-green p-6 text-white text-left">
              <h3 className="font-heading text-xl font-bold">Delivery details</h3>
              <p className="text-brand-gold-light text-xs mt-1">Complete your order with Shree Prasad</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-brand-green" size={18} />
                  <textarea
                    placeholder="Enter your full building, block, street address & landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={3}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Payment Method</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50/50 cursor-pointer text-sm font-bold text-gray-700">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="w-4 h-4 text-brand-green focus:ring-brand-green"
                    />
                    <span>UPI / Scan QR Code</span>
                  </label>
                  
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50/50 cursor-pointer text-sm font-bold text-gray-700">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="w-4 h-4 text-brand-green focus:ring-brand-green"
                    />
                    <span>Credit / Debit Card</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50/50 cursor-pointer text-sm font-bold text-gray-700">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="w-4 h-4 text-brand-green focus:ring-brand-green"
                    />
                    <span>Cash / Pay On Delivery</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="bg-gray-50 border-t border-gray-100 p-6 flex gap-3">
              <button
                onClick={() => setCheckoutStep('browsing')}
                className="flex-1 py-3 border border-gray-200 rounded-xl font-semibold text-sm text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Back to Cart
              </button>
              <button
                onClick={handlePlaceOrder}
                disabled={!address}
                className={`flex-1 py-3 rounded-xl font-semibold text-sm text-center transition-all ${
                  !address
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-brand-green text-white hover:bg-brand-green-dark shadow-lg shadow-brand-green/20'
                }`}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {checkoutStep === 'success' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-6 text-center space-y-6 border border-gray-100 animate-scale-up">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600 border-4 border-green-100">
              <CheckCircle size={36} />
            </div>
            
            <div className="space-y-1.5">
              <h3 className="font-heading text-xl font-bold text-gray-800">Order Placed Successfully!</h3>
              <p className="text-gray-500 text-xs font-medium">Your feast is being packed with care.</p>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-dashed border-gray-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400 font-bold uppercase">Order ID</span>
                <span className="font-bold text-gray-700">SPB-DEL-{Math.floor(10000 + Math.random() * 90000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-bold uppercase">Estimated Time</span>
                <span className="font-bold text-brand-green">35-45 Mins</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-bold uppercase">Status</span>
                <span className="font-bold text-brand-gold-dark">Kitchen preparing...</span>
              </div>
            </div>

            <button
              onClick={resetOrderFlow}
              className="w-full py-3 bg-brand-green text-white hover:bg-brand-green-dark rounded-xl font-semibold text-sm transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
