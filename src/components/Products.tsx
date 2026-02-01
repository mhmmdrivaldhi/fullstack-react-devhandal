import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createClient, Entry, EntrySkeletonType } from 'contentful';

interface ProductFields {
  name: string;
  description: {
    content: Array<{
      content: Array<{
        value: string;
      }>;
    }>;
  }
  price: number;
  category: string;
  image?: {
    sys?: {
      type?: string;
      linkType?: string;
      id?: string;
    };
  };
  feature?: string[];
}

type ProductSkeleton = EntrySkeletonType<ProductFields, 'parfum'>;
type Product = Entry<ProductSkeleton>;

const client = createClient({
  space: 'fxfc242oyx17',
  accessToken: 'cRCzxgNIyewksTdK6_bjwZNsleLgNRsGSHYe6r1Eib0',
});

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await client.getEntries<ProductSkeleton>({
          content_type: 'parfum',
        });

        const safeProducts = response.items.filter(
          (item) => Boolean(item.fields?.name)
        );

        setProducts(safeProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-20 text-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-navy-900 mx-auto" />
      </section>
    );
  }

  return (
    <section className="py-20 bg-white" id="products">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const imageUrl = (product.fields.image?.fields as any)?.file?.url;
            return (
              <div
                key={product.sys.id}
                className="bg-gray-50 rounded-lg shadow-lg"
              >
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={String(product.fields.name)}
                    className="w-full h-64 object-cover"
                  />
                )}

                <div className="p-6">
                  <h3 className="text-xl font-semibold">
                    {String(product.fields.name)}
                  </h3>

                  <p className="text-gray-600 mb-4">
                    {(product.fields.description as any)?.content?.[0]?.content?.[0]?.value}
                  </p>

                  <span className="font-bold text-gold-400">
                    Rp {product.fields.price.toLocaleString()}
                  </span>

                  {product.fields.feature && (
                    <ul className="mt-4">
                      {Array.isArray(product.fields.feature) && product.fields.feature.map((f, i) => (
                        <li key={i}>✔ {f}</li>
                      ))}
                    </ul>
                  )}

                  <Link
                    to={`/products/${product.sys.id}`}
                    className="block mt-4 bg-navy-900 text-white py-2 text-center rounded"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;