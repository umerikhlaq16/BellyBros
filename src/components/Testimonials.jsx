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
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto bg-black rounded-[3rem] p-12 md:p-20 relative">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Stars */}
            <div className="text-[#FF5B00] flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <FaStar key={s} />
              ))}
            </div>
            
            {/* Quote */}
            <h2 className="text-white text-4xl md:text-6xl font-black italic mb-12 leading-tight min-h-[140px] md:min-h-[180px]">
              {testimonialsData[index].quote}
            </h2>

            {/* Bottom Section: User Info & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              
              {/* User Profile */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gray-500 overflow-hidden">
                  <img src={testimonialsData[index].image} alt={testimonialsData[index].name} />
                </div>
                <div>
                  <h5 className="text-white font-bold text-xl uppercase">{testimonialsData[index].name}</h5>
                  <p className="text-gray-500 uppercase tracking-widest text-sm">{testimonialsData[index].role}</p>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex gap-3">
                <button 
                  onClick={prevSlide}
                  className="w-14 h-14 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-[#FF5B00] hover:border-[#FF5B00] transition-all duration-300"
                >
                  <FaArrowLeft size={20} />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-14 h-14 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-[#FF5B00] hover:border-[#FF5B00] transition-all duration-300"
                >
                  <FaArrowRight size={20} />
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