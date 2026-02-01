import React from 'react';

const Hero: React.FC = () => {
  return (
    <>
      {/* Jumbotron Thumbnail */}
      <section className="bg-gradient-to-r from-gray-50 to-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">Express Your Unique Vibe</h2>
              <p className="text-lg md:text-xl text-gray-700 mb-8">Untuk Gen Z dan Milenial yang berani berbeda. Temukan parfum yang mencerminkan kepribadianmu dan buat setiap momen jadi unforgettable.</p>
            </div>
            <div data-aos="fade-left" className="text-center">
              <div className="relative">
                <div className="w-80 h-80 mx-auto bg-gradient-to-br from-navy-900 to-navy-800 rounded-full flex items-center justify-center shadow-2xl">
                  <div className="w-72 h-72 bg-white rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <i className="fas fa-spray-can text-6xl text-navy-900 mb-4"></i>
                      <h3 className="text-2xl font-bold text-navy-900">NOXÉ</h3>
                      <p className="text-gold-400 font-semibold">Elegant Fragrance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Original Hero Section */}
      <section className="relative bg-gradient-to-r from-navy-900 to-navy-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gold-400 opacity-10 animate-pulse"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gold-400" data-aos="fade-up">
            NOXÉ
          </h1>
          <p className="text-xl md:text-2xl mb-8" data-aos="fade-up" data-aos-delay="200">
            Elegansi yang Tak Terlupakan
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="400">
            Temukan aroma yang memikat dan meninggalkan kesan abadi di setiap momen hidup Anda.
          </p>
          <a href="#products" className="bg-gold-400 text-navy-900 px-8 py-3 rounded-full font-semibold hover:bg-gold-300 transition duration-300" data-aos="fade-up" data-aos-delay="600">
            Jelajahi Koleksi
          </a>
        </div>
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-2 h-2 bg-gold-400 rounded-full animate-ping"></div>
          <div className="absolute top-20 right-20 w-1 h-1 bg-gold-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-gold-400 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-10 right-1/3 w-1 h-1 bg-gold-400 rounded-full animate-ping" style={{ animationDelay: '3s' }}></div>
        </div>
      </section>
    </>
  );
};

export default Hero;
