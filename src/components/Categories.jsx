import React from 'react';
import { motion } from 'framer-motion';

const Categories = () => {
  const lineup = [
    { 
      name: 'The Burgers', 
      desc: 'Smashed to perfection', 
      img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&auto=format&fit=crop',
      gridClass: 'md:col-span-8 md:row-span-2', 
      tag: 'Best Seller'
    },
    { 
      name: 'Sides', 
      desc: 'Crispy & Loaded', 
      img: '/images.jpeg',
      gridClass: 'md:col-span-4 md:row-span-1',
      tag: 'New'
    },
    { 
      name: 'Shakes', 
      desc: 'Thick & Creamy', 
      img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop',
      gridClass: 'md:col-span-4 md:row-span-1',
      tag: 'Cooling'
    },
    { 
      name: 'Hot Deals', 
      desc: 'Save Big on Combos', 
      img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&auto=format&fit=crop',
      gridClass: 'md:col-span-12 md:row-span-1', 
      tag: 'Limited'
    },
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header (Center Aligned as requested) --- */}
        <div className="mb-12 md:mb-16 flex flex-col items-center text-center">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-[#FF5B00] font-black text-xs uppercase tracking-[0.4em] mb-2 block text-center">Menu Preview</span>
            <h2 className="text-5xl md:text-8xl font-black uppercase italic leading-none text-black tracking-tighter">
              THE <span className="text-[#FF5B00]">LINEUP</span>
            </h2>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-4 leading-tight">
              Carefully curated categories for your ultimate cravings.
            </p>
          </motion.div>
        </div>

        {/* --- Responsive Container: Mobile Slider / Desktop Grid --- */}
        <div className="flex md:grid md:grid-cols-12 gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x pb-8 md:pb-0 auto-rows-[250px]">
          {lineup.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative rounded-[2.5rem] overflow-hidden group cursor-pointer border-2 border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 
                flex-shrink-0 w-[85vw] md:w-auto snap-center h-[400px] md:h-auto ${cat.gridClass}`}
            >
              {/* Image */}
              <img 
                src={cat.img} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                alt={cat.name}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              {/* Tag (Back to Left Alignment) */}
              <div className="absolute top-6 left-6">
                <span className="bg-[#FF5B00] text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl md:opacity-0 md:-translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
                  {cat.tag}
                </span>
              </div>

              {/* Card Content (Back to Original Left Alignment) */}
              <div className="absolute bottom-8 left-8 right-8 text-left">
                <h3 className="text-white text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none mb-2">
                  {cat.name}
                </h3>
                
                <div className="flex items-center justify-between md:opacity-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
                  <p className="text-gray-300 font-medium text-xs uppercase tracking-widest">{cat.desc}</p>
                  <span className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black">
                    →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default Categories;