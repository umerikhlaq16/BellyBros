import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaEnvelope } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-black italic tracking-tighter mb-4">
              BELLY<span className="text-[#FF5B00]">BROS.</span>
            </h2>
            <p className="text-gray-400 max-w-md text-lg">
              Slaying hunger since 2024. The home of the juiciest patties and the craziest drips in the city.
            </p>
          </div>
          
          <div className="relative">
            <p className="text-sm uppercase tracking-widest font-bold mb-4 text-[#FF5B00]">Join the squad</p>
            <div className="flex bg-white/5 border border-white/10 rounded-2xl p-2 focus-within:border-[#FF5B00] transition-all">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-none outline-none flex-1 px-4 text-white"
              />
              <button className="bg-[#FF5B00] hover:bg-[#ff7a2e] text-black font-black uppercase px-6 py-3 rounded-xl transition-all">
                Join Now
              </button>
            </div>
          </div>
        </div>

        <hr className="border-white/10 mb-16" />

        {/* Middle Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-[#FF5B00]">Explore</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Menu</li>
              <li className="hover:text-white transition-colors cursor-pointer">Locations</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bros Merch</li>
              <li className="hover:text-white transition-colors cursor-pointer">Nutrition</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6 text-[#FF5B00]">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-white transition-colors cursor-pointer">Track Order</li>
              <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
              <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="font-bold uppercase tracking-widest mb-6 text-[#FF5B00]">Find Us</h4>
            <p className="text-gray-400 mb-2">123 Burger Street, Downtown Flavor City</p>
            <p className="text-gray-400 mb-6">Open Daily: 11:00 AM - 02:00 AM</p>
            <div className="flex gap-4">
              {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FF5B00] hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-gray-500 text-sm">
          <p>© 2026 BELLYBROS FOODS INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0 uppercase tracking-tighter font-bold">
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