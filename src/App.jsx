import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Home from './Pages/Home'; // Jahan aapne saare components stack kiye hain

// Ek chota sa helper function taaki page change hone par screen hamesha top par jaye
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <Router>
      {/* Page switch hone par top par scroll karne ke liye */}
      <ScrollToTop />

      {/* Navbar hamesha top par rahega fixed */}
      <Navbar />

      <Routes>
        {/* Main Home Page jahan Hero, Features, Chefs sab stack hain */}
        <Route path="/" element={<Home />} />

        

        {/* Baki pages bhi isi tarah add honge */}
        <Route path="/about" element={<div className="pt-40 text-center font-black text-5xl">ABOUT US</div>} />
        <Route path="/contact" element={<div className="pt-40 text-center font-black text-5xl">CONTACT BELLYBROS</div>} />
      </Routes>
    </Router>
  );
}

export default App;