import React, { useState } from 'react';
import { LogoFull } from './Logo';
import { MapPin, ShoppingBag, User, Menu, X, Calendar } from 'lucide-react';


interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenBooking: () => void;
  onOpenCart: () => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
}

const CITIES = ['Bengaluru', 'Mumbai', 'Pune', 'Goa'];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenBooking,
  onOpenCart,
  selectedCity,
  setSelectedCity,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'order', label: 'Order Online' },
    { id: 'club', label: 'Shree Club' },
    { id: 'giftcards', label: 'Gift Cards' },
    { id: 'outlets', label: 'Our Outlets' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div className="cursor-pointer" onClick={() => handleNavClick('home')}>
          <LogoFull size={38} lightBg={true} />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-semibold tracking-wide transition-colors relative py-2 ${
                activeTab === item.id
                  ? 'text-brand-green font-bold'
                  : 'text-gray-600 hover:text-brand-green'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Actions Section */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          
          {/* Location Selector */}
          <div className="relative">
            <button
              onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 hover:border-brand-green/30 hover:bg-gray-50 text-xs font-bold text-gray-700 transition-all"
            >
              <MapPin size={14} className="text-brand-green" />
              <span>{selectedCity}</span>
            </button>
            
            {cityDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 origin-top-right rounded-xl border border-gray-100 bg-white shadow-xl ring-1 ring-black/5 focus:outline-none z-50">
                <div className="py-1">
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 transition-colors ${
                        selectedCity === city ? 'text-brand-green bg-brand-green/5' : 'text-gray-600'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-full text-gray-600 hover:bg-gray-50 hover:text-brand-green transition-all"
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold font-body text-[10px] font-bold text-brand-green-dark border-2 border-white animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile */}
          <button className="p-2 rounded-full text-gray-600 hover:bg-gray-50 hover:text-brand-green transition-all">
            <User size={21} />
          </button>

          {/* Persistent CTA: Book Table */}
          <button
            onClick={onOpenBooking}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-green hover:bg-brand-green-dark text-white font-heading text-xs font-bold shadow-lg shadow-brand-green/10 transition-all hover:scale-[1.03]"
          >
            <Calendar size={14} className="text-brand-gold" />
            <span>Book Table</span>
          </button>
        </div>

        {/* Mobile Header Buttons (Burger, Cart, Booking) */}
        <div className="flex md:hidden items-center gap-2">
          {/* Quick Booking Icon */}
          <button
            onClick={onOpenBooking}
            className="p-2 rounded-full bg-brand-green text-brand-gold shadow-sm hover:scale-105 transition-all"
          >
            <Calendar size={18} />
          </button>

          {/* Mobile Cart */}
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-full text-gray-600 hover:bg-gray-50 transition-all"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-gold text-[9px] font-bold text-brand-green-dark">
                {cartCount}
              </span>
            )}
          </button>

          {/* Burger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 hover:text-brand-green transition-all"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3 animate-fade-in shadow-inner">
          
          {/* Mobile Navigation Links */}
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === item.id
                    ? 'bg-brand-green/5 text-brand-green font-bold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
            {/* Mobile Location Selector */}
            <div className="flex items-center gap-1">
              <MapPin size={16} className="text-brand-green" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="text-xs font-bold text-gray-700 bg-transparent focus:outline-none"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Mobile Profile Link */}
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600">
              <User size={14} />
              <span>My Profile</span>
            </button>
          </div>

        </div>
      )}
    </header>
  );
};
