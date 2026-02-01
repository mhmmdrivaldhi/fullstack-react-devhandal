import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Putri',
      role: 'Profesional Marketing',
      content: 'NOXÉ benar-benar mengubah cara saya memandang parfum. Aromanya elegan dan tahan lama, membuat saya merasa percaya diri sepanjang hari.',
      rating: 5,
    },
    {
      name: 'Ahmad Rahman',
      role: 'Entrepreneur',
      content: 'Sebagai seseorang yang sering bertemu klien, NOXÉ membantu saya meninggalkan kesan pertama yang positif. Kualitasnya luar biasa.',
      rating: 5,
    },
    {
      name: 'Maya Sari',
      role: 'Designer Interior',
      content: 'Aroma NOXÉ sangat unik dan tidak biasa. Saya suka bagaimana setiap parfum memiliki karakteristiknya sendiri. Pelayanan juga sangat baik.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-900 mb-4" data-aos="fade-up">
            Apa Kata Pelanggan Kami
          </h2>
          <p className="text-xl text-gray-600" data-aos="fade-up" data-aos-delay="200">
            Pengalaman nyata dari mereka yang telah merasakan keajaiban NOXÉ.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300" data-aos="fade-up" data-aos-delay={index * 200}>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star text-gold-400"></i>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <h4 className="font-semibold text-navy-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
