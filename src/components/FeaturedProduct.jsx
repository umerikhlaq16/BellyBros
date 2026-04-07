import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiZap, FiAward } from 'react-icons/fi';
import { HiFire } from 'react-icons/hi'; 

const FeaturedProduct = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-12 md:py-20 px-4 md:px-6 overflow-hidden">
      
      {/* 1. Background Decorative Text (Ghost Typography) - Scaled for mobile */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none whitespace-nowrap select-none">
        <h2 className="text-[45vw] lg:text-[35vw] font-black italic uppercase leading-none">
          SIGNATURE
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
        
        {/* --- LEFT SIDE: THE BURGER HERO --- */}
        <div className="relative flex justify-center items-center group order-1">
          {/* Glowing Aura Effect */}
          <div className="absolute w-[80%] h-[80%] bg-[#FF5B00] blur-[80px] md:blur-[130px] opacity-20 rounded-full animate-pulse" />
          
          <motion.div
            initial={{ rotate: -15, scale: 0.7, opacity: 0 }}
            whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full flex justify-center"
          >
            {/* Main Image - Responsive Width */}
            <img 
              src="/5.webp" 
              alt="Signature Smash" 
              className="w-[85%] sm:w-full max-w-[320px] md:max-w-[580px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Floating Price Sticker - Adjusted size for small screens */}
            <motion.div 
              animate={{ y: [0, -10, 0], rotate: [8, 12, 8] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -top-4 -right-2 md:-top-6 md:-right-6 bg-[#FFB800] text-black w-20 h-20 md:w-28 md:h-28 rounded-full flex flex-col items-center justify-center border-[4px] md:border-[6px] border-black shadow-[6px_6px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_rgba(0,0,0,1)] rotate-12"
            >
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-tighter">ONLY FOR</span>
              <span className="text-lg md:text-2xl font-black italic leading-none">Rs. 950</span>
            </motion.div>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: BENTO CONTENT --- */}
        <div className="space-y-8 md:space-y-10 order-2">
          <div className="space-y-4 text-center lg:text-left">
            <motion.h3 
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[#FF5B00] text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-[0.85] tracking-tighter"
            >
              THE <br /> O.G SMASH.
            </motion.h3>
            <p className="text-white/40 text-xs sm:text-sm md:text-base max-w-md mx-auto lg:mx-0 leading-relaxed font-medium">
              A double-pressed prime beef patty, hit with our secret "Bros Glaze", caramelized onions, and dripping cheese. This isn't just a burger—it's a masterpiece.
            </p>
          </div>

          {/* Feature Grid (Bento Cards) - Adjusted for ultra-small screens */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="bg-white/[0.03] border border-white/10 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] hover:bg-white/[0.08] transition-all hover:border-[#FF5B00]/40 group">
              <HiFire className="text-[#FF5B00] text-2xl md:text-4xl mb-2 md:mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black text-[10px] md:text-xs uppercase tracking-widest">Spice Level</h4>
              <p className="text-white/30 text-[8px] md:text-[10px] mt-1 uppercase">Perfectly Balanced</p>
            </div>
            
            <div className="bg-white/[0.03] border border-white/10 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] hover:bg-white/[0.08] transition-all hover:border-[#FFB800]/40 group">
              <FiZap className="text-[#FFB800] text-2xl md:text-4xl mb-2 md:mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black text-[10px] md:text-xs uppercase tracking-widest">Prep Speed</h4>
              <p className="text-white/30 text-[8px] md:text-[10px] mt-1 uppercase">10-12 Minutes</p>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2.5rem] col-span-2 flex items-center justify-between group cursor-pointer hover:bg-[#FF5B00]/10 hover:border-[#FF5B00]/50">
              <div className="flex items-center gap-3 md:gap-5">
                <div className="bg-[#FF5B00] p-3 md:p-4 rounded-2xl md:rounded-3xl rotate-[-5deg] group-hover:rotate-0 transition-transform">
                    <FiAward className="text-white text-xl md:text-3xl" />
                </div>
                <div>
                   <h4 className="text-white font-black text-sm md:text-lg uppercase tracking-tight">Best in Lahore</h4>
                   <p className="text-white/30 text-[8px] md:text-[10px] uppercase tracking-[0.2em]">Ranked #1 Smashed Burger</p>
                </div>
              </div>
              <FiPlus className="text-white/20 mr-2 md:mr-4 group-hover:text-white group-hover:rotate-90 transition-all text-xl md:text-3xl" />
            </div>
          </div>

          {/* Action CTA - Larger tap target for mobile */}
          <motion.button 
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#FF5B00] text-white py-5 md:py-6 rounded-[1.5rem] md:rounded-[2rem] font-black text-base md:text-lg uppercase tracking-[0.2em] shadow-[0_20px_40px_-12px_rgba(255,91,0,0.4)] active:shadow-none transition-all"
          >
            GRAB THE SMASH
          </motion.button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProduct;