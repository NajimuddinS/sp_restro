import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, ShoppingBag, Award, Sparkles } from 'lucide-react';
import paneerTikkaImg from '../assets/paneer_tikka.png';
import tandooriTangdiImg from '../assets/tandoori_tangdi.png';
import paneerTikkaTransImg from '../assets/paneer_tikka_trans.png';
import tandooriTangdiTransImg from '../assets/tandoori_tangdi_trans.png';


interface HeroCarouselProps {
  onBookClick: () => void;
  onOrderClick: () => void;
  onClubClick: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onBookClick,
  onOrderClick,
  onClubClick,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "The Ultimate Live Grill Experience",
      highlight: "Unlimited Buffet",
      description: "Delve into succulent charcoal-grilled skewers prepared right at your table. Over 25+ starters, main course feast, and dessert paradise await you.",
      ctaText: "Book a Table",
      ctaIcon: <Calendar size={16} />,
      onClick: onBookClick,
      bgGradient: "from-brand-green-dark via-brand-green to-slate-900",
      accentIcon: <Sparkles className="text-brand-gold animate-bounce" size={24} />,
      badge: "LIVE TABLE GRILL",
      centerImage: paneerTikkaTransImg,
      rotation: "rotate-12",
    },
    {
      title: "Handcrafted Cocktails & Spirits",
      highlight: "Premium Bar Experience",
      description: "Quench your thirst with our elite collection of mocktails, craft cocktails, and premium spirits curated to match our fiery charcoal grills.",
      ctaText: "Order Online",
      ctaIcon: <ShoppingBag size={16} />,
      onClick: onOrderClick,
      bgGradient: "from-slate-900 via-brand-green-dark to-brand-green",
      accentIcon: <Sparkles className="text-brand-gold animate-pulse" size={24} />,
      badge: "SHREE BAR SPECIALS",
      centerImage: tandooriTangdiTransImg,
      rotation: "rotate-0",
    },
    {
      title: "Dine Like Royalty, Get Rewarded",
      highlight: "Join The Shree Club",
      description: "Earn 5% cashback in Shree Coins on every buffet. Unlock complimentary birthday cakes, priority reservation slots, and elite seasonal discounts.",
      ctaText: "Explore Loyalty",
      ctaIcon: <Award size={16} />,
      onClick: onClubClick,
      bgGradient: "from-brand-green via-brand-green-dark to-slate-900",
      accentIcon: <Award className="text-brand-gold animate-pulse" size={24} />,
      badge: "LOYALTY PROGRAM",
      centerImage: paneerTikkaTransImg,
      rotation: "rotate-12",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[460px] md:h-[540px] w-full overflow-hidden bg-slate-950">
      
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 flex items-center transition-all duration-1000 ease-in-out ${
            index === currentSlide 
              ? 'opacity-100 scale-100 z-10 visible' 
              : 'opacity-0 scale-95 pointer-events-none z-0 invisible'
          }`}
        >
          {/* Background Vector Art / Gradient Glows */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-90`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,178,111,0.15),transparent_60%)]" />
          
          {/* Geometric decorative elements */}
          <div className="absolute -bottom-20 -left-10 w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />

          {/* Slide Content */}
          <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12 z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-24 md:pb-32">
            
            {/* Text details */}
            <div className="col-span-1 md:col-span-7 text-left space-y-3 md:space-y-4">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-[10px] font-extrabold tracking-widest text-brand-gold border border-brand-gold/20">
                {slide.accentIcon}
                <span>{slide.badge}</span>
              </div>
              
              <h1 className="font-heading text-2xl md:text-4xl font-extrabold text-white leading-tight">
                {slide.title} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-light via-brand-gold to-brand-gold-dark">
                  {slide.highlight}
                </span>
              </h1>
              
              <p className="text-gray-300 text-xs md:text-sm font-medium leading-relaxed max-w-2xl">
                {slide.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={slide.onClick}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark font-heading text-xs font-black shadow-lg shadow-brand-gold/10 hover:shadow-brand-gold/20 transition-all hover:scale-[1.03]"
                >
                  {slide.ctaIcon}
                  <span>{slide.ctaText}</span>
                </button>
                
                <button
                  onClick={onBookClick}
                  className="px-5 py-2.5 rounded-full border border-white/30 text-white hover:bg-white/10 font-heading text-xs font-semibold transition-all"
                >
                  View Buffet Rates
                </button>
              </div>

            </div>

              {/* Visual Vector Showcase (Right Side) */}
            <div className="hidden md:flex col-span-1 md:col-span-5 justify-center items-center relative">
              {/* Concentric Background Circle (Centered behind the grill) */}
              <div className="absolute w-80 h-80 rounded-full border border-brand-gold/10 animate-[spin_40s_linear_infinite] pointer-events-none" />
              
              {/* Gold Circular grill graphic (Spins!) */}
              <div className="w-64 h-64 rounded-full border-4 border-dashed border-brand-gold/40 flex items-center justify-center animate-[spin_60s_linear_infinite] shadow-xl relative z-10">
                {/* Inner ring */}
                <div className="w-48 h-48 rounded-full border-2 border-brand-gold/20 flex items-center justify-center">
                  {/* Grill lines */}
                  <div className="w-40 h-40 rounded-full border border-brand-gold/10 flex flex-col justify-between py-4 overflow-hidden bg-brand-green-dark/40 backdrop-blur-sm">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-[1px] w-full bg-brand-gold/20" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bigger Featured Food Image (Stationary, transparent, and floating!) */}
              <div 
                className="absolute w-56 h-56 flex items-center justify-center z-20 transition-all duration-300 pointer-events-none animate-float"
                style={{ mixBlendMode: 'lighten' }}
              >
                <img 
                  src={slide.centerImage} 
                  alt="Featured Grilled Food" 
                  className={`w-full h-full object-contain scale-110 ${slide.rotation || ''}`}
                />
              </div>

              {/* Hot charcoal glow underneath the food */}
              <div className="absolute w-32 h-32 rounded-full bg-[radial-gradient(circle,rgba(212,178,111,0.55),transparent_70%)] animate-pulse z-15 pointer-events-none" />

              {/* Floating skewer graphics */}
              <div className="absolute top-6 left-6 rotate-12 bg-white/10 backdrop-blur-md px-3 py-2 rounded-2xl border border-white/20 shadow-2xl text-[10px] font-bold text-white flex items-center gap-2.5 animate-bounce z-25">
                <img src={paneerTikkaImg} alt="Paneer Tikka" className="w-8 h-8 rounded-full object-cover border border-brand-gold/30" />
                <span className="text-brand-gold">Paneer Tikka</span>
              </div>
              <div className="absolute bottom-10 right-2 -rotate-12 bg-white/10 backdrop-blur-md px-3 py-2 rounded-2xl border border-white/20 shadow-2xl text-[10px] font-bold text-white flex items-center gap-2.5 animate-pulse z-25">
                <img src={tandooriTangdiImg} alt="Tandoori Tangdi" className="w-8 h-8 rounded-full object-cover border border-brand-gold/30" />
                <span className="text-brand-gold">Tandoori Tangdi</span>
              </div>
            </div>

          </div>

        </div>
      ))}

      {/* Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-all z-20"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-all z-20"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-22 md:bottom-26 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'w-8 bg-brand-gold' : 'w-2.5 bg-white/40'
            }`}
          />
        ))}
      </div>

    </div>
  );
};
