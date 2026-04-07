import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiOutlineShoppingBag } from 'react-icons/hi';
import { IoClose } from 'react-icons/io5';
import { FaUtensils, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa6';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-500 px-6 md:px-16 py-5 ${
        scrolled 
        ? 'bg-[#FF5B00]/10 backdrop-blur-xl border-b border-white/10 py-4 shadow-2xl' 
        : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        
        {/* --- Logo Section --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="bg-[#FF5B00] p-2 rounded-lg group-hover:rotate-[360deg] transition-all duration-700 shadow-lg">
            <FaUtensils className="text-white text-lg" />
          </div>
          <Link to="/" className="text-xl font-medium tracking-tight text-white uppercase italic">
            BELLY<span className="text-[#FF5B00]">BROS</span>
          </Link>
        </motion.div>

        {/* --- Desktop Navigation (Lighter Fonts) --- */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="relative text-white/80 font-medium text-xs uppercase tracking-[0.2em] group transition-colors hover:text-white"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#FF5B00] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* --- Right Actions --- */}
        <div className="flex items-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden md:flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full font-bold text-[10px] uppercase tracking-widest shadow-xl transition-all hover:bg-[#FF5B00] hover:text-white"
          >
            <HiOutlineShoppingBag className="text-base" />
            Order Now
          </motion.button>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white text-3xl transition-transform active:scale-90"
          >
            <HiMenuAlt3 />
          </button>
        </div>
      </div>

      {/* --- Mobile Menu (Glassy Overlay) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 h-screen w-full bg-black/95 backdrop-blur-2xl z-[110] flex flex-col md:hidden"
          >
            <div className="flex justify-between items-center p-8">
              <span className="text-white font-black text-2xl italic">BELLY<span className="text-[#FF5B00]">BROS</span></span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white bg-white/10 p-3 rounded-full"
              >
                <IoClose size={24} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-10 space-y-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Link 
                    to={link.path} 
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-light text-white hover:text-[#FF5B00] transition-colors lowercase italic"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="p-10 border-t border-white/10 flex flex-col gap-8">
               <button className="w-full bg-[#FF5B00] text-white py-4 rounded-xl font-bold text-sm tracking-[0.2em]">
                 GET THE SMASH
               </button>
               <div className="flex gap-8 justify-center text-white/30 text-xl">
                 <FaInstagram className="hover:text-white" />
                 <FaTwitter className="hover:text-white" />
                 <FaYoutube className="hover:text-white" />
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;