import React from 'react';
import { motion } from 'framer-motion';
// Fixed Imports: Missing FiFlame removed, HiFire added
import { FiPlus, FiZap, FiAward } from 'react-icons/fi';
import { HiFire } from 'react-icons/hi'; 

const FeaturedProduct = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-20 px-6 overflow-hidden">
      
      {/* 1. Background Decorative Text (Ghost Typography) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none whitespace-nowrap select-none">
        <h2 className="text-[35vw] font-black italic uppercase leading-none">
          SIGNATURE
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* --- LEFT SIDE: THE BURGER HERO --- */}
        <div className="relative flex justify-center items-center group">
          {/* Glowing Aura Effect */}
          <div className="absolute w-[70%] h-[70%] bg-[#FF5B00] blur-[130px] opacity-20 rounded-full animate-pulse" />
          
          <motion.div
            initial={{ rotate: -15, scale: 0.7, opacity: 0 }}
            whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Image */}
            <img 
              src="https://pngimg.com/d/burger_sandwich_PNG4135.png" 
              alt="Signature Smash" 
              className="w-full max-w-[580px] drop-shadow-[0_45px_55px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700"
            />
            
            {/* Floating Price Sticker (Hand-drawn / Brutalist style) */}
            <motion.div 
              animate={{ y: [0, -12, 0], rotate: [8, 12, 8] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-[#FFB800] text-black w-28 h-28 rounded-full flex flex-col items-center justify-center border-[6px] border-black shadow-[10px_10px_0px_rgba(0,0,0,1)] rotate-12"
            >
              <span className="text-[10px] font-black uppercase tracking-tighter">ONLY FOR</span>
              <span className="text-2xl font-black italic leading-none">Rs. 950</span>
            </motion.div>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: BENTO CONTENT --- */}
        <div className="space-y-10">
          <div className="space-y-4">
            <motion.h3 
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[#FF5B00] text-6xl md:text-8xl font-black uppercase leading-[0.8] tracking-tighter"
            >
              THE <br /> O.G SMASH.
            </motion.h3>
            <p className="text-white/40 text-sm md:text-base max-w-md leading-relaxed font-medium">
              A double-pressed prime beef patty, hit with our secret "Bros Glaze", caramelized onions, and dripping cheese. This isn't just a burger—it's a masterpiece.
            </p>
          </div>

          {/* Feature Grid (Bento Cards) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/[0.03] border border-white/10 p-6 rounded-[2.5rem] hover:bg-white/[0.08] transition-all hover:border-[#FF5B00]/40 group">
              <HiFire className="text-[#FF5B00] text-4xl mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black text-xs uppercase tracking-widest">Spice Level</h4>
              <p className="text-white/30 text-[10px] mt-1 uppercase">Perfectly Balanced</p>
            </div>
            
            <div className="bg-white/[0.03] border border-white/10 p-6 rounded-[2.5rem] hover:bg-white/[0.08] transition-all hover:border-[#FFB800]/40 group">
              <FiZap className="text-[#FFB800] text-4xl mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black text-xs uppercase tracking-widest">Prep Speed</h4>
              <p className="text-white/30 text-[10px] mt-1 uppercase">10-12 Minutes</p>
            </div>

            <div className="bg-white/[0.03] border border-white/10 p-6 rounded-[2.5rem] col-span-2 flex items-center justify-between group cursor-pointer hover:bg-[#FF5B00]/10 hover:border-[#FF5B00]/50">
              <div className="flex items-center gap-5">
                <div className="bg-[#FF5B00] p-4 rounded-3xl rotate-[-5deg] group-hover:rotate-0 transition-transform">
                    <FiAward className="text-white text-3xl" />
                </div>
                <div>
                   <h4 className="text-white font-black text-lg uppercase tracking-tight">Best in Lahore</h4>
                   <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">Ranked #1 Smashed Burger</p>
                </div>
              </div>
              <FiPlus className="text-white/20 mr-4 group-hover:text-white group-hover:rotate-90 transition-all text-3xl" />
            </div>
          </div>

          {/* Action CTA */}
          <motion.button 
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#FF5B00] text-white py-6 rounded-[2rem] font-black text-lg uppercase tracking-[0.2em] shadow-[0_25px_50px_-12px_rgba(255,91,0,0.5)] active:shadow-none transition-all"
          >
            GRAB THE SMASH
          </motion.button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProduct;