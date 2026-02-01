import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-gold-400 mb-4">NOXÉ</h3>
            <p className="text-gray-300 mb-4">Elegansi yang Tak Terlupakan. Temukan aroma yang memikat dan meninggalkan kesan abadi.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition duration-300">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition duration-300">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Produk</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#products" className="hover:text-gold-400 transition duration-300">
                  Koleksi Parfum
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400 transition duration-300">
                  Kategori
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400 transition duration-300">
                  Terbaru
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Dukungan</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-gold-400 transition duration-300">
                  Kontak Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400 transition duration-300">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400 transition duration-300">
                  Pengiriman
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 NOXÉ Parfum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
