import React from 'react';
import { motion } from 'framer-motion';
import { FaApple, FaGooglePlay } from 'react-icons/fa6';

const AppPromo = () => {
  return (
    <section className="py-20 px-6 bg-[#f8f8f8] overflow-hidden">
      {/* Main Container Card */}
      <div className="max-w-6xl mx-auto relative bg-[#FFB800] rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(255,184,0,0.3)]">
        
        {/* Subtle Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/food.png')`,
            backgroundSize: '180px',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 p-8 md:p-16">
          
          {/* --- LEFT: MINIMAL CONTENT --- */}
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-[0.9] text-black tracking-tight">
                GET THE <br /> <span className="text-white">BROS APP.</span>
              </h2>
              <p className="text-black/60 font-medium text-lg mt-6 max-w-sm mx-auto lg:mx-0">
                The fastest way to smash your hunger. Exclusive deals, right in your pocket.
              </p>
            </motion.div>

            {/* Clean Minimal Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <motion.button 
                whileHover={{ y: -5 }}
                className="bg-black text-white px-8 py-4 rounded-2xl flex items-center gap-3 transition-transform shadow-lg"
              >
                <FaApple size={22} />
                <span className="text-sm font-black uppercase tracking-widest">App Store</span>
              </motion.button>

              <motion.button 
                whileHover={{ y: -5 }}
                className="bg-white/20 backdrop-blur-md border border-white/30 text-black px-8 py-4 rounded-2xl flex items-center gap-3 transition-all"
              >
                <FaGooglePlay size={20} />
                <span className="text-sm font-black uppercase tracking-widest">Play Store</span>
              </motion.button>
            </div>
          </div>

          {/* --- RIGHT: CLEAN MOCKUP (Image Enlarged) --- */}
          <div className="relative flex justify-center lg:justify-end">
            {/* White Soft Glow (Enlarged halo to match the much larger phone) */}
            <div className="absolute w-96 h-96 bg-white/30 blur-[100px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            
            <motion.div
              initial={{ y: 60, rotate: 5 }}
              whileInView={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              /* Enlarged the phone mockup container significantly */
              className="relative w-full max-w-[420px] md:max-w-[500px] lg:max-w-[750px]"
            >
              <img 
                src="/App.png" 
                alt="App Mockup" 
                className="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.2)]"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AppPromo;