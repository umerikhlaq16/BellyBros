import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-10 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12 lg:mb-16 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tighter mb-4">
              BELLY<span className="text-[#FF5B00]">BROS.</span>
            </h2>
            <p className="text-gray-400 max-w-md mx-auto lg:mx-0 text-base md:text-lg">
              Slaying hunger since 2024. The home of the juiciest patties and the craziest drips in the city.
            </p>
          </div>
          
          <div className="relative w-full max-w-md mx-auto lg:mr-0 lg:ml-auto">
            <p className="text-xs md:text-sm uppercase tracking-widest font-bold mb-4 text-[#FF5B00] text-center lg:text-left">
              Join the squad
            </p>
            {/* Responsive Input Group: Stacks on ultra-small screens */}
            <div className="flex flex-col sm:flex-row bg-white/5 border border-white/10 rounded-2xl p-2 focus-within:border-[#FF5B00] transition-all gap-2 sm:gap-0">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-none outline-none flex-1 px-4 py-3 sm:py-0 text-white text-sm"
              />
              <button className="bg-[#FF5B00] hover:bg-[#ff7a2e] text-black font-black uppercase px-6 py-3 rounded-xl transition-all text-sm w-full sm:w-auto">
                Join Now
              </button>
            </div>
          </div>
        </div>

        <hr className="border-white/10 mb-12 lg:mb-16" />

        {/* Middle Section: Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-16 text-center sm:text-left">
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-[#FF5B00] text-sm">Explore</h4>
            <ul className="space-y-3 text-gray-400 text-sm md:text-base">
              <li className="hover:text-white transition-colors cursor-pointer">Menu</li>
              <li className="hover:text-white transition-colors cursor-pointer">Locations</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bros Merch</li>
              <li className="hover:text-white transition-colors cursor-pointer">Nutrition</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-[#FF5B00] text-sm">Support</h4>
            <ul className="space-y-3 text-gray-400 text-sm md:text-base">
              <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-white transition-colors cursor-pointer">Track Order</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
              <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          <div className="sm:col-span-2">
            <h4 className="font-bold uppercase tracking-widest mb-6 text-[#FF5B00] text-sm">Find Us</h4>
            <p className="text-gray-400 mb-2 text-sm md:text-base px-4 sm:px-0">123 Burger Street, Downtown Flavor City</p>
            <p className="text-gray-400 mb-6 text-sm md:text-base italic">Open Daily: 11:00 AM - 02:00 AM</p>
            <div className="flex justify-center sm:justify-start gap-4">
              {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FF5B00] hover:text-black transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="flex flex-col lg:flex-row justify-between items-center pt-8 border-t border-white/5 text-gray-500 text-[10px] md:text-xs text-center gap-6">
          <p className="uppercase tracking-wider">© 2026 BELLYBROS FOODS INC. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 uppercase tracking-tighter font-bold">
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-white cursor-pointer transition-colors">Cookies</span>
            <span className="hover:text-white cursor-pointer transition-colors">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;