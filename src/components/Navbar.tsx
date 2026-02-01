import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-navy-900">
              NOXÉ
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-700 hover:text-gold-400 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Tentang
            </a>
            <a href="#products" className="text-gray-700 hover:text-gold-400 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Produk
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-gold-400 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Testimoni
            </a>
            <a href="#contact" className="text-gray-700 hover:text-gold-400 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Kontak
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-gold-400 focus:outline-none">
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-gold-400 transition duration-300">
              Tentang
            </a>
            <a href="#products" className="block px-3 py-2 text-gray-700 hover:text-gold-400 transition duration-300">
              Produk
            </a>
            <a href="#testimonials" className="block px-3 py-2 text-gray-700 hover:text-gold-400 transition duration-300">
              Testimoni
            </a>
            <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-gold-400 transition duration-300">
              Kontak
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
