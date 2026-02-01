import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-navy-900 text-white" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">
          Siap Menciptakan Kesan yang Tak Terlupakan?
        </h2>
        <p className="text-xl mb-8" data-aos="fade-up" data-aos-delay="200">
          Temukan aroma yang sempurna untuk setiap momen hidup Anda. Hubungi kami sekarang dan mulailah perjalanan menuju elegansi sejati.
        </p>
        <a
          href="https://wa.me/6289637856545?text=Halo, saya tertarik dengan parfum NOXÉ"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-green-500 text-white py-4 px-8 rounded-full font-semibold hover:bg-green-600 transition duration-300 text-lg"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <i className="fab fa-whatsapp mr-3 text-xl"></i>
          Hubungi Kami via WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Contact;
