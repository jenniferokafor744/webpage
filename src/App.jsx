import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Heropage from './components/Heropage';
import Navbar from './components/Navbar';
import Features from './components/Features';
import Testimonials from './components/Testimonials';

function App  () {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<><Heropage /><Features /><Testimonials /></>} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      
    </div>
  )
}

export default App 

