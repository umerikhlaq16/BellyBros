import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa6';

const chefs = [
  {
    id: 1,
    name: 'Zaryab Ali',
    role: 'Patty Expert',
    img: '/1.webp',
    handle: '@zaryab.smash'
  },
  {
    id: 2,
    name: 'Sana Khan',
    role: 'Sauce Architect',
    img: '/2.webp',
    handle: '@hamza.sauce'
  },
  {
    id: 3,
    name: 'Saad Ahmed',
    role: 'Grill Master',
    img: '/3.webp',
    handle: '@saad.grills'
  }
];

const Chefs = () => {
  return (
    <section className="py-20 bg-[#fafafa] px-6 overflow-hidden">
      {/* --- Center Aligned Header --- */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#FF5B00] font-black text-[10px] uppercase tracking-[0.5em] mb-3 block">The Minds Behind</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none text-black">
            THE <span className="text-[#FF5B00]">BELLY BROS</span>
          </h2>
          <div className="w-20 h-1.5 bg-black mx-auto mt-6 rounded-full" />
        </motion.div>
      </div>

      {/* --- Responsive Container: Mobile Slider / Desktop Grid --- */}
      <div className="max-w-7xl mx-auto flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible no-scrollbar snap-x pb-10 md:pb-0">
        {chefs.map((chef, i) => (
          <motion.div
            key={chef.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex-shrink-0 w-[85vw] md:w-auto snap-center group relative"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-[3rem] h-[500px] border-[6px] border-white shadow-xl transition-all duration-500 group-hover:border-black/5 group-hover:shadow-2xl">
              <img 
                src={chef.img} 
                alt={chef.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Floating "Official" Sticker */}
              <div className="absolute top-6 right-6 -rotate-12 group-hover:rotate-0 transition-transform">
                 <span className="bg-black text-white text-[8px] font-black px-4 py-2 rounded-full uppercase tracking-tighter">
                   Official Bro
                 </span>
              </div>
            </div>

            {/* Bottom Content Card: Sliding Animation */}
            <div className="absolute bottom-6 left-6 right-6 bg-white p-6 rounded-[2rem] shadow-2xl translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
               <div className="flex justify-between items-start mb-4">
                 <div>
                    <h4 className="text-xl font-black uppercase tracking-tighter text-black">{chef.name}</h4>
                    <p className="text-[#FF5B00] text-[10px] font-bold uppercase tracking-widest">{chef.role}</p>
                 </div>
                 <div className="text-[10px] font-black opacity-20 italic">{chef.handle}</div>
               </div>

               {/* Social Icons with Tooltip/Hover feel */}
               <div className="flex gap-3 border-t pt-4 border-gray-100">
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#FF5B00] hover:text-white transition-all">
                    <FaInstagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                    <FaTwitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#0077B5] hover:text-white transition-all">
                    <FaLinkedinIn size={18} />
                  </a>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Chefs;