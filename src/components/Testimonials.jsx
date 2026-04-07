import React, { useState } from 'react';
import { FaStar, FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import { motion, AnimatePresence } from 'framer-motion';

// Slider Data Array
const testimonialsData = [
  {
    id: 1,
    quote: <>"Best burgers in the city! The cheese drip is insane. <span className="text-[#FF5B00]">BellyBros</span> never disappoints!"</>,
    name: "John Wick",
    role: "Burger Lover",
    image: "https://i.pravatar.cc/100?img=11"
  },
  {
    id: 2,
    quote: <>"Absolutely smashed it! The patties are incredibly juicy. <span className="text-[#FF5B00]">BellyBros</span> is the real deal!"</>,
    name: "Sarah Connor",
    role: "Food Critic",
    image: "https://i.pravatar.cc/100?img=5"
  },
  {
    id: 3,
    quote: <>"I've tried every burger joint in town, and <span className="text-[#FF5B00]">BellyBros</span> is easily the king. 10/10."</>,
    name: "Bruce Wayne",
    role: "Night Vigilante",
    image: "https://i.pravatar.cc/100?img=8"
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  return (
    <section className="py-12 md:py-24 px-4 md:px-6 overflow-hidden">
      {/* Container: Adjusted padding for ultra-small screens */}
      <div className="max-w-7xl mx-auto bg-black rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 relative">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Stars: Centered on mobile */}
            <div className="text-[#FF5B00] flex justify-center md:justify-start gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <FaStar key={s} className="text-sm md:text-base" />
              ))}
            </div>
            
            {/* Quote: Scaled font size for mobile */}
            <h2 className="text-white text-2xl sm:text-3xl md:text-6xl font-black italic mb-10 md:mb-12 leading-tight min-h-[120px] md:min-h-[180px] text-center md:text-left">
              {testimonialsData[index].quote}
            </h2>

            {/* Bottom Section: User Info & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              
              {/* User Profile: Centered on mobile */}
              <div className="flex items-center justify-center md:justify-start gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-500 overflow-hidden border-2 border-[#FF5B00]/20">
                  <img 
                    src={testimonialsData[index].image} 
                    alt={testimonialsData[index].name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <h5 className="text-white font-bold text-lg md:text-xl uppercase leading-tight">
                    {testimonialsData[index].name}
                  </h5>
                  <p className="text-gray-500 uppercase tracking-widest text-[10px] md:text-sm">
                    {testimonialsData[index].role}
                  </p>
                </div>
              </div>

              {/* Slider Controls: Centered on mobile */}
              <div className="flex justify-center md:justify-end gap-3">
                <button 
                  onClick={prevSlide}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-[#FF5B00] hover:border-[#FF5B00] transition-all duration-300 active:scale-90"
                >
                  <FaArrowLeft size={18} />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-[#FF5B00] hover:border-[#FF5B00] transition-all duration-300 active:scale-90"
                >
                  <FaArrowRight size={18} />
                </button>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Testimonials;