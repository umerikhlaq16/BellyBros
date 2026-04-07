import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa6';

const Hero = () => {
  const { scrollY } = useScroll();
  
  // Parallax for deep effect
  const ySubtitle = useTransform(scrollY, [0, 500], [0, 50]);
  const backgroundScale = useTransform(scrollY, [0, 500], [1.1, 1]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] overflow-hidden flex flex-col justify-center px-6 md:px-16 lg:px-24">
      
      {/* 1. BACKGROUND IMAGE & OVERLAYS */}
      <motion.div 
        style={{ scale: backgroundScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=2000&auto=format&fit=crop" 
          alt="Background"
          className="w-full h-full object-cover filter brightness-[0.45]"
        />
        {/* Left-side focus gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
      </motion.div>

      {/* 2. MAIN CONTENT (LEFT ALIGNED) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl flex flex-col items-start gap-4 md:gap-6"
      >
        {/* Badge */}
        <motion.div 
          variants={itemVariants}
          className="bg-white text-black px-4 py-1.5 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] shadow-xl"
        >
          Premium Quality Standard ★
        </motion.div>

        {/* Heading: Optimized for all screens */}
        <motion.h1 
          variants={itemVariants}
          className="text-white text-[16vw] sm:text-[12vw] lg:text-[8vw] font-medium uppercase leading-[0.9] tracking-tighter"
          style={{ fontFamily: 'inherit' }} // Uses your index.css font
        >
          THE PERFECT <br />
          <span className="text-[#FF5B00]">SMASH.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.h2 
          variants={itemVariants}
          style={{ y: ySubtitle }}
          className="text-white/90 text-xl md:text-3xl lg:text-4xl font-medium uppercase tracking-tight max-w-xl"
        >
          NOT JUST <span className="text-[#FF5B00]">FAST FOOD.</span> <br className="hidden md:block" /> IT&apos;S CULINARY ART.
        </motion.h2>

        {/* Description: Slightly smaller for better balance */}
        <motion.p
          variants={itemVariants}
          className="text-white/50 text-xs md:text-base font-light max-w-md md:max-w-lg leading-relaxed mt-2"
        >
          Experience the ultimate taste with our hand-crafted, locally sourced ingredients. Smashed to absolute perfection every single time.
        </motion.p>

        {/* 3. BUTTONS: Fully responsive */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto"
        >
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center justify-center gap-3 bg-[#FF5B00] text-white px-8 py-4 rounded-xl font-medium text-sm uppercase tracking-widest shadow-lg transition-all"
          >
            Order Now
            <FiArrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255,255,255,1)', color: '#000' }}
            className="bg-transparent border-2 border-white/20 text-white/80 px-8 py-4 rounded-xl font-medium text-sm uppercase tracking-widest transition-all"
          >
            Explore Menu
          </motion.button>
        </motion.div>
      </motion.div>

      {/* 4. SOCIALS (BOTTOM RIGHT) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.2 } }}
        className="absolute right-6 md:right-12 bottom-8 flex items-center gap-5 text-white/30 text-lg md:text-xl z-20"
      >
        <a href="#" className="hover:text-[#FF5B00] transition-colors"><FaInstagram /></a>
        <a href="#" className="hover:text-[#FF5B00] transition-colors"><FaTwitter /></a>
        <a href="#" className="hover:text-[#FF5B00] transition-colors"><FaYoutube /></a>
      </motion.div>

    </section>
  );
};

export default Hero;