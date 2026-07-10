import { useState } from 'react';
import { Gift, Send, CheckCircle, Award } from 'lucide-react';
import { Logo } from './Logo';


const CARD_THEMES = [
  { id: 'birthday', label: 'Birthday Celebration', color: 'from-amber-400 via-orange-500 to-rose-600', emoji: '🎂', text: 'text-white' },
  { id: 'anniversary', label: 'Anniversary Special', color: 'from-brand-gold-dark via-[#c5a059] to-brand-green-dark', emoji: '🥂', text: 'text-white' },
  { id: 'festive', label: 'Festive Season', color: 'from-rose-700 via-brand-gold-dark to-brand-green-dark', emoji: '🪔', text: 'text-white' },
  { id: 'corporate', label: 'Corporate Gifting', color: 'from-slate-800 via-brand-green-dark to-slate-900', emoji: '💼', text: 'text-white' },
];

export const GiftCards: React.FC = () => {
  const [theme, setTheme] = useState(CARD_THEMES[0]);
  const [amount, setAmount] = useState('1000');
  const [recName, setRecName] = useState('');
  const [recEmail, setRecEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'editing' | 'success'>('editing');
  const [voucherCode, setVoucherCode] = useState('');

  const handleBuyCard = (e: React.FormEvent) => {
    e.preventDefault();
    const code = 'SPB-GIFT-' + Math.random().toString(36).substring(2, 7).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);
    setVoucherCode(code);
    setCheckoutStep('success');
  };

  const handleReset = () => {
    setCheckoutStep('editing');
    setRecName('');
    setRecEmail('');
    setSenderName('');
    setMessage('');
    setAmount('1000');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section */}
        <div className="bg-brand-green rounded-3xl p-8 text-white text-left relative overflow-hidden shadow-xl mb-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,178,111,0.15),transparent_60%)]" />
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-gold text-brand-green-dark text-[10px] font-extrabold uppercase tracking-widest">
              SHREE PRASAD HAPPINESS CARD
            </span>
            <h1 className="font-heading text-3xl md:text-5xl font-black">Gift Unlimited Dining</h1>
            <p className="text-brand-gold-light text-xs md:text-sm font-medium leading-relaxed">
              Surprise your loved ones with the gift of a royal feast. Personalize a digital gift voucher for birthdays, anniversaries, or corporate appreciation.
            </p>
          </div>
        </div>

        {checkoutStep === 'editing' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Customizer (Left 7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 space-y-6 text-left">
              <h3 className="font-heading text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-2">
                <Gift size={20} className="text-brand-green" />
                <span>Customize Your Gift Card</span>
              </h3>

              <form onSubmit={handleBuyCard} className="space-y-6">
                
                {/* 1. Theme Selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">1. Select Card Theme</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {CARD_THEMES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTheme(t)}
                        className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center gap-1.5 ${
                          theme.id === t.id
                            ? 'border-brand-green bg-brand-green/5 text-brand-green'
                            : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-xl">{t.emoji}</span>
                        <span className="text-center">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Amount Selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">2. Choose Card Value</label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {['500', '1000', '2000', '5000'].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                          amount === val
                            ? 'bg-brand-gold text-brand-green-dark border-brand-gold font-black'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        ₹{val}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-sm font-bold text-gray-500">Custom Value (₹)</span>
                    <input
                      type="number"
                      placeholder="Other Amount (Min: ₹250, Max: ₹10,000)"
                      min={250}
                      max={10000}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-36 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm font-bold text-gray-800"
                    />
                  </div>
                </div>

                {/* 3. Personalization Details */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">3. Gifting Details</label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Recipient Name</label>
                      <input
                        type="text"
                        placeholder="Who is this card for?"
                        required
                        value={recName}
                        onChange={(e) => setRecName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-xs font-semibold text-gray-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Recipient Email</label>
                      <input
                        type="email"
                        placeholder="recipient@email.com"
                        required
                        value={recEmail}
                        onChange={(e) => setRecEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-xs font-semibold text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Your Name</label>
                      <input
                        type="text"
                        placeholder="Your name"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-xs font-semibold text-gray-700"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Personal Message</label>
                      <input
                        type="text"
                        placeholder="Happy Birthday! Have a feast! (Optional)"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-xs font-semibold text-gray-700"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!recName || !recEmail || !senderName || !amount}
                  className={`w-full py-3.5 rounded-xl font-heading text-sm font-black transition-all ${
                    !recName || !recEmail || !senderName || !amount
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-brand-green text-white hover:bg-brand-green-dark shadow-lg shadow-brand-green/20 hover:scale-[1.01]'
                  }`}
                >
                  Generate & Purchase Gift Card
                </button>

              </form>
            </div>

            {/* Live Card Preview (Right 5 Cols) */}
            <div className="lg:col-span-5 space-y-6 sticky top-24">
              <h4 className="text-sm font-extrabold text-gray-700 uppercase tracking-wider text-left">Live Card Preview</h4>
              
              {/* Card Canvas */}
              <div className={`w-full h-[250px] rounded-2xl bg-gradient-to-br ${theme.color} border border-white/20 p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden text-left ${theme.text}`}>
                
                {/* Gloss / Light reflection */}
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),transparent_50%)] pointer-events-none" />
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-xl pointer-events-none" />

                {/* Top Row */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <Logo size={36} />
                    <div className="leading-none text-left">
                      <span className="font-heading font-black text-xs block">SHREE PRASAD</span>
                      <span className="font-body text-[7px] tracking-widest uppercase opacity-75 font-semibold">BAR & RESTAURANT</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[8px] tracking-widest uppercase font-extrabold opacity-75">HAPPINESS CARD</span>
                    <Gift size={20} className="mt-1 opacity-90" />
                  </div>
                </div>

                {/* Middle: Custom message preview */}
                <div className="space-y-1 py-4">
                  <div className="text-xs font-semibold opacity-75">TO: <span className="font-extrabold">{recName || 'Recipient Name'}</span></div>
                  <p className="text-[10px] italic font-semibold line-clamp-2 leading-relaxed opacity-95">
                    "{message || 'Wishing you the grandest feast of unlimited food and drinks at Shree Prasad! Enjoy!'}"
                  </p>
                  <div className="text-[10px] font-semibold opacity-75">FROM: <span className="font-extrabold">{senderName || 'Sender Name'}</span></div>
                </div>

                {/* Bottom Row */}
                <div className="flex justify-between items-end border-t border-white/10 pt-3">
                  <span className="text-[8px] font-mono opacity-60 uppercase tracking-widest">VALID ALL OUTLETS • MOCK VOUCHER</span>
                  <span className="font-heading text-2xl font-black">
                    ₹{amount || '1000'}
                  </span>
                </div>

              </div>

              {/* Security info */}
              <div className="p-4 rounded-xl border border-gray-200 bg-white text-left text-xs font-semibold text-gray-500 space-y-2">
                <p className="flex items-center gap-2">
                  <Award size={14} className="text-brand-green" />
                  <span>No expiry date. Fully transferable.</span>
                </p>
                <p className="flex items-center gap-2">
                  <Send size={14} className="text-brand-green" />
                  <span>Sent instantly via email to recipient.</span>
                </p>
              </div>

            </div>

          </div>
        ) : (
          /* Gift Card Order Success view */
          <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-6 text-center space-y-6 border border-gray-100 animate-scale-up">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-600 border-4 border-green-100">
              <CheckCircle size={36} />
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-gray-800">Gift Card Sent!</h3>
              <p className="text-gray-500 text-xs mt-1">We have emailed the Happiness Card directly to {recEmail}.</p>
            </div>

            {/* Generated Voucher Receipt */}
            <div className={`w-full h-[180px] rounded-2xl bg-gradient-to-br ${theme.color} p-5 flex flex-col justify-between text-left text-white shadow-xl relative overflow-hidden`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-1.5">
                  <Logo size={24} />
                  <span className="font-heading font-black text-[10px]">SHREE PRASAD</span>
                </div>
                <span className="text-[8px] font-bold tracking-widest uppercase">GIFT CARD ACTIVE</span>
              </div>
              <div>
                <span className="text-[9px] text-white/60 block font-semibold">VOUCHER CODE</span>
                <span className="font-mono text-base font-bold tracking-wider">{voucherCode}</span>
              </div>
              <div className="flex justify-between items-end border-t border-white/10 pt-2 text-xs">
                <span>TO: {recName}</span>
                <span className="font-heading font-black text-lg">₹{amount}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-brand-green text-white hover:bg-brand-green-dark rounded-xl font-semibold text-sm transition-colors"
            >
              Gift Another Card
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
