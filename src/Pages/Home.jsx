import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

import Categories from '../components/Categories'; 
import Chefs from '../components/Chefs'; 
import Testimonials from '../components/Testimonials';

import FeaturedProduct from '../components/FeaturedProduct';
import AppPromo from '../components/AppPromo';
import Footer from '../components/Footer';


const Home = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProduct />
      
      <Chefs />
      {/* <AppPromo/> */}
      <Testimonials />
      <Footer/>

    </div>
  );
};

export default Home;