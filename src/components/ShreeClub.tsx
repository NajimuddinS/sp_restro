import React, { useState } from 'react';
import { Award, Compass, Sparkles, CheckCircle2, QrCode, LogIn, Coins } from 'lucide-react';

import { Logo } from './Logo';

export const ShreeClub: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      setOtpSent(true);
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 4) {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setOtpSent(false);
    setPhone('');
    setOtp('');
  };

  const perks = [
    { title: "5% Coins Cashback", desc: "Earn 5 Shree Coins on every ₹100 spent at our buffet or bar, redeemable on future dining." },
    { title: "Birthday Freebies", desc: "A complimentary signature cake, royal welcome, and exclusive celebration performance." },
    { title: "Priority Reservation", desc: "Access to members-only booking queues during high-demand festival seasons." },
    { title: "Welcome Bonus", desc: "Get 100 Shree Coins immediately upon signing up and verifying your profile." },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section */}
        <div className="bg-gradient-to-r from-brand-green via-brand-green-dark to-slate-900 rounded-3xl p-8 md:p-12 text-white text-left relative overflow-hidden shadow-xl mb-12">
          {/* Decorative glowing background elements */}
          <div className="absolute top-0 right-0 w-[50%] h-full bg-[radial-gradient(circle_at_80%_20%,rgba(212,178,111,0.2),transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-brand-gold/5 blur-3xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/15 text-brand-gold text-xs font-bold border border-brand-gold/20">
                <Sparkles size={14} />
                <span>EXCELLENCE IN LOYALTY</span>
              </div>
              <h1 className="font-heading text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Introducing <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-light via-brand-gold to-brand-gold-dark">
                  The Shree Club
                </span>
              </h1>
              <p className="text-gray-300 text-sm md:text-base font-medium max-w-xl leading-relaxed">
                Dine like royalty. Gather Shree Coins on every visit, and redeem them for unlimited buffets, premium drinks, and customized party experiences.
              </p>
            </div>

            {/* Login / Card (Right 5 Cols) */}
            <div className="lg:col-span-5 w-full flex justify-center">
              {!isLoggedIn ? (
                /* Mock Login Form Box */
                <div className="w-full max-w-sm bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl space-y-4">
                  <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2">
                    <LogIn size={18} className="text-brand-gold" />
                    <span>Access Member Dashboard</span>
                  </h3>
                  
                  {!otpSent ? (
                    <form onSubmit={handleSendOtp} className="space-y-4 text-left">
                      <div>
                        <label className="block text-xs font-bold text-gray-300 mb-1.5">Mobile Number</label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-xl bg-white/20 border border-r-0 border-white/20 text-gray-300 text-sm font-semibold">+91</span>
                          <input
                            type="tel"
                            placeholder="Enter 10-digit number"
                            maxLength={10}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                            className="flex-1 min-w-0 block w-full px-4 py-2.5 rounded-r-xl bg-white/5 border border-white/20 focus:outline-none focus:ring-1 focus:ring-brand-gold text-white text-sm font-semibold"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={phone.length !== 10}
                        className={`w-full py-2.5 rounded-xl font-heading text-xs font-bold transition-all ${
                          phone.length === 10
                            ? 'bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark'
                            : 'bg-white/10 text-white/40 cursor-not-allowed'
                        }`}
                      >
                        Send Verification Code
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-4 text-left">
                      <div>
                        <label className="block text-xs font-bold text-gray-300 mb-1.5">Enter 4-Digit OTP</label>
                        <input
                          type="text"
                          placeholder="0 0 0 0"
                          maxLength={4}
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/20 focus:outline-none focus:ring-1 focus:ring-brand-gold text-white text-center text-lg font-black tracking-[1em]"
                        />
                        <p className="text-[10px] text-gray-300 font-semibold mt-1">Mock OTP: Enter any 4 numbers (e.g. 1234)</p>
                      </div>
                      <button
                        type="submit"
                        disabled={otp.length !== 4}
                        className={`w-full py-2.5 rounded-xl font-heading text-xs font-bold transition-all ${
                          otp.length === 4
                            ? 'bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark'
                            : 'bg-white/10 text-white/40 cursor-not-allowed'
                        }`}
                      >
                        Verify OTP
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                /* Premium Membership Card View */
                <div className="w-full max-w-sm bg-gradient-to-br from-brand-green-dark to-slate-900 border border-brand-gold/30 p-6 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col justify-between h-[230px] group">
                  <div className="absolute top-0 right-0 bg-brand-gold/10 px-3 py-1 text-[9px] font-extrabold tracking-widest text-brand-gold rounded-bl-lg">
                    GOLD MEMBER
                  </div>
                  
                  {/* Top: Brand info and Icon */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <Logo size={32} />
                      <div className="text-left leading-none">
                        <span className="font-heading font-black text-white text-xs block">SHREE CLUB</span>
                        <span className="font-body text-brand-gold text-[7px] tracking-wider uppercase font-semibold">Gold Tier loyalty</span>
                      </div>
                    </div>
                    <Award className="text-brand-gold animate-pulse" size={24} />
                  </div>

                  {/* Middle: Shree Coins Balance */}
                  <div className="text-left">
                    <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider block">Shree Coins Balance</span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Coins className="text-brand-gold" size={20} />
                      <span className="text-3xl font-black text-white font-heading">650</span>
                      <span className="text-[10px] text-brand-gold font-bold self-end mb-1">Coins</span>
                    </div>
                  </div>

                  {/* Bottom: Name / Card ID and QR Button */}
                  <div className="flex justify-between items-end border-t border-white/10 pt-3">
                    <div className="text-left">
                      <span className="font-bold text-white text-xs block">Shree Prasad Guest</span>
                      <span className="font-mono text-gray-400 text-[9px]">ID: SC-9832049</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all">
                        <QrCode size={16} />
                      </button>
                      <button
                        onClick={handleLogout}
                        className="text-[9px] font-bold text-red-400 hover:text-red-300 py-1 px-2 rounded-lg border border-red-500/20 bg-red-500/5 transition-colors"
                      >
                        LOGOUT
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Benefits Grid */}
        <div className="space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="font-heading text-2xl md:text-4xl font-extrabold text-gray-900">Member Exclusive Privileges</h2>
            <p className="text-gray-500 text-xs md:text-sm font-semibold">Join the most rewarded food lovers club in India. Sign up takes less than 30 seconds.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((perk, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 text-left space-y-3 hover:border-brand-green/20 transition-all">
                <div className="w-10 h-10 rounded-full bg-brand-green/5 text-brand-green flex items-center justify-center font-bold">
                  <CheckCircle2 size={20} />
                </div>
                <h4 className="font-heading font-bold text-gray-800 text-base">{perk.title}</h4>
                <p className="text-gray-500 text-xs font-semibold leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Preview Section (Visible when Logged In) */}
        {isLoggedIn && (
          <div className="mt-16 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 text-left space-y-6 animate-fade-in">
            <h3 className="font-heading text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 flex items-center gap-2">
              <Compass size={20} className="text-brand-green" />
              <span>Membership Ledger & Rewards Catalogue</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Rewards Catalogue (Left 7 Cols) */}
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-sm font-extrabold text-gray-700 uppercase tracking-wider mb-2">Redeem Coins</h4>
                <div className="space-y-3">
                  {[
                    { title: "Free Complimentary Buffet (Weekday)", cost: 500, desc: "Get one standard lunch/dinner buffet free at any branch on Mon-Sat." },
                    { title: "Complimentary Cocktail Pitcher", cost: 250, desc: "One pitcher of craft cocktail or Sangria during your dine-in buffet." },
                    { title: "Celebration Party Cake (1 Kg)", cost: 150, desc: "A luxury customized chocolate truffle cake prepared by our patisserie." },
                    { title: "Free Mocktail Starter", cost: 100, desc: "Choose one signature mocktail to kick off your dining feast." }
                  ].map((reward, i) => (
                    <div key={i} className="flex justify-between items-center p-4 border border-gray-100 rounded-xl bg-gray-50/50 hover:bg-gray-50 hover:border-brand-green/10 transition-all gap-4">
                      <div className="space-y-1">
                        <span className="font-bold text-gray-800 text-sm">{reward.title}</span>
                        <p className="text-xs text-gray-400 font-semibold">{reward.desc}</p>
                      </div>
                      <button className="shrink-0 py-1.5 px-4 rounded-lg bg-brand-green hover:bg-brand-green-dark text-white font-heading text-xs font-bold flex items-center gap-1">
                        <span>Redeem</span>
                        <span className="text-[10px] text-brand-gold font-bold">({reward.cost} c)</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity (Right 5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <h4 className="text-sm font-extrabold text-gray-700 uppercase tracking-wider mb-2">Recent Transactions</h4>
                <div className="border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-100 bg-gray-50/30 text-xs font-semibold text-gray-600">
                  {[
                    { type: "Dine-In Buffet", outlet: "Indiranagar Branch", date: "July 04, 2026", coins: "+150 Coins", isCredit: true },
                    { type: "Cocktail Pitcher Redemption", outlet: "Redeemed reward", date: "June 28, 2026", coins: "-250 Coins", isCredit: false },
                    { type: "Dine-In Buffet", outlet: "MG Road Branch", date: "June 15, 2026", coins: "+220 Coins", isCredit: true },
                    { type: "Welcome Bonus", outlet: "Sign-up Reward", date: "June 14, 2026", coins: "+100 Coins", isCredit: true }
                  ].map((tx, idx) => (
                    <div key={idx} className="p-4 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors">
                      <div className="space-y-0.5 text-left">
                        <span className="font-bold text-gray-800 block text-xs">{tx.type}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{tx.outlet} • {tx.date}</span>
                      </div>
                      <span className={`font-bold font-heading text-sm ${tx.isCredit ? 'text-green-600' : 'text-red-500'}`}>
                        {tx.coins}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
