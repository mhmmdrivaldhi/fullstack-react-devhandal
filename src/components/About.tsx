import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 className="text-4xl font-bold text-navy-900 mb-6">Tentang NOXÉ</h2>
            <div className="space-y-4 text-lg text-gray-700">
              <p>
                NOXÉ adalah brand parfum modern yang diciptakan untuk generasi yang berani tampil dan ingin meninggalkan kesan. Setiap aroma dirancang untuk menegaskan karakter, membangun kepercayaan diri, dan memperkuat kehadiran—bukan sekadar wangi, tapi identitas.

                Dengan sentuhan clean, bold, dan modern, NOXÉ menghadirkan parfum untuk setiap vibe dan momen. Satu semprotan cukup untuk membuatmu diingat.
              </p>
            </div>
          </div>
          <div data-aos="fade-left">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <i className="fas fa-star text-3xl text-gold-400 mb-2"></i>
                  <h3 className="font-semibold text-navy-900">Kualitas Premium</h3>
                  <p className="text-sm text-gray-600">Bahan terbaik dari seluruh dunia</p>
                </div>
                <div className="text-center">
                  <i className="fas fa-heart text-3xl text-gold-400 mb-2"></i>
                  <h3 className="font-semibold text-navy-900">Cinta pada Detail</h3>
                  <p className="text-sm text-gray-600">Setiap aroma diciptakan dengan hati</p>
                </div>
                <div className="text-center">
                  <i className="fas fa-globe text-3xl text-gold-400 mb-2"></i>
                  <h3 className="font-semibold text-navy-900">Inspirasi Global</h3>
                  <p className="text-sm text-gray-600">Terinspirasi dari budaya dunia</p>
                </div>
                <div className="text-center">
                  <i className="fas fa-users text-3xl text-gold-400 mb-2"></i>
                  <h3 className="font-semibold text-navy-900">Komunitas</h3>
                  <p className="text-sm text-gray-600">Bergabunglah dengan para pencinta aroma</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
