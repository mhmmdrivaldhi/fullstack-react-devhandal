import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { createClient } from 'contentful';

interface Product {
  sys: {
    id: string;
  };
  fields: {
    name: string;
    description: string;
    price: number;
    category: string;
    image: {
      fields: {
        file: {
          url: string;
        };
      };
    };
    feature: string[];
  };
}

const client = createClient({
  space: 'fxfc242oyx17',
  accessToken: 'cRCzxgNIyewksTdK6_bjwZNsleLgNRsGSHYe6r1Eib0',
});

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const response = await client.getEntry(id);
        setProduct(response as unknown as Product);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-900"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Produk tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <img src={`https:${product.fields.image.fields.file.url}`} alt={product.fields.name} className="w-full rounded-lg shadow-lg" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-navy-900 mb-4">{product.fields.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{product.fields.description}</p>
            <div className="mb-6">
              <span className="text-3xl font-bold text-gold-400">Rp {product.fields.price.toLocaleString()}</span>
            </div>
            <div className="mb-6">
              <span className="inline-block bg-navy-900 text-white px-3 py-1 rounded-full text-sm">{product.fields.category}</span>
            </div>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-navy-900 mb-4">Fitur:</h3>
              <ul className="space-y-2">
                {product.fields.feature.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <i className="fas fa-check text-gold-400 mr-3"></i>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={`https://wa.me/6289637856545?text=Halo, saya tertarik dengan parfum ${product.fields.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-500 text-white py-3 px-8 rounded-full font-semibold hover:bg-green-600 transition duration-300"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
