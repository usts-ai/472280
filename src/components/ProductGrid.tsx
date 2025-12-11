import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Bougie Parfumée Vanille Bourbon',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1606800053561-5b8b3c0b3b3b?w=800&q=80',
    description: 'Une bougie aux notes chaudes et gourmandes de vanille bourbon, créée pour apaiser vos sens.',
    category: 'Parfumée',
  },
  {
    id: 2,
    name: 'Bougie Élégance Rose',
    price: 52.00,
    image: 'https://images.unsplash.com/photo-1606800053561-5b8b3c0b3b3b?w=800&q=80',
    description: 'Inspirée des jardins de Provence, cette bougie dégage un parfum délicat de rose.',
    category: 'Parfumée',
  },
  {
    id: 3,
    name: 'Bougie Lavande Provençale',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1606800053561-5b8b3c0b3b3b?w=800&q=80',
    description: 'L\'essence apaisante de la lavande dans une bougie artisanale de luxe.',
    category: 'Relaxante',
  },
  {
    id: 4,
    name: 'Bougie Cèdre et Santal',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1606800053561-5b8b3c0b3b3b?w=800&q=80',
    description: 'Un mélange sophistiqué de cèdre et santal pour une ambiance boisée et raffinée.',
    category: 'Premium',
  },
  {
    id: 5,
    name: 'Bougie Jardin Secret',
    price: 49.00,
    image: 'https://images.unsplash.com/photo-1606800053561-5b8b3c0b3b3b?w=800&q=80',
    description: 'Un parfum floral complexe évoquant un jardin secret en pleine floraison.',
    category: 'Parfumée',
  },
  {
    id: 6,
    name: 'Bougie Ambre et Musc',
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1606800053561-5b8b3c0b3b3b?w=800&q=80',
    description: 'Des notes sensuelles d\'ambre et de musc pour une atmosphère enveloppante.',
    category: 'Premium',
  },
];

const ProductGrid: React.FC = () => {
  return (
    <section id="collection" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Notre Collection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection exclusive de bougies de luxe, chacune
            créée avec passion et savoir-faire artisanal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {mockProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-black text-white rounded-full text-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
          >
            Voir toute la collection
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
