'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Alle Producten' },
    { id: 'kant-en-klaar', name: 'Kant-en-klaar' },
    { id: 'op-maat', name: 'Op maat gemaakt' },
    { id: 'accessoires', name: 'Accessoires' }
  ];

  const products = [
    {
      id: 1,
      name: 'Luxe Blonde Lace Front',
      price: '€299',
      originalPrice: '€349',
      image: '/placeholder-wig-1.jpg',
      category: 'kant-en-klaar',
      rating: 4.9,
      reviews: 127,
      inStock: true,
      isNew: true
    },
    {
      id: 2,
      name: 'Ombre Bob Style',
      price: '€249',
      originalPrice: null,
      image: '/placeholder-wig-2.jpg',
      category: 'kant-en-klaar',
      rating: 4.8,
      reviews: 89,
      inStock: true,
      isNew: false
    },
    {
      id: 3,
      name: 'Custom Lace Wig',
      price: 'Vanaf €399',
      originalPrice: null,
      image: '/placeholder-wig-3.jpg',
      category: 'op-maat',
      rating: 5.0,
      reviews: 45,
      inStock: true,
      isNew: false
    },
    {
      id: 4,
      name: 'Bruine Lace Front',
      price: '€279',
      originalPrice: '€329',
      image: '/placeholder-wig-4.jpg',
      category: 'kant-en-klaar',
      rating: 4.7,
      reviews: 156,
      inStock: true,
      isNew: false
    },
    {
      id: 5,
      name: 'Wig Cap Set',
      price: '€24.99',
      originalPrice: null,
      image: '/placeholder-accessory-1.jpg',
      category: 'accessoires',
      rating: 4.6,
      reviews: 203,
      inStock: true,
      isNew: false
    },
    {
      id: 6,
      name: 'Luxe Collectie Custom',
      price: 'Vanaf €599',
      originalPrice: null,
      image: '/placeholder-wig-5.jpg',
      category: 'op-maat',
      rating: 5.0,
      reviews: 23,
      inStock: true,
      isNew: true
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
              Onze Collectie
            </h1>
            <p className="text-lg text-secondary/80 max-w-2xl mx-auto">
              Ontdek onze uitgebreide collectie luxe pruiken van echt haar. 
              Van kant-en-klare stijlen tot volledig op maat gemaakte pruiken.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-secondary'
                    : 'bg-white text-secondary border-2 border-primary/20 hover:border-primary'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-luxury transition-shadow duration-200 group"
              >
                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-6xl">💇‍♀️</span>
                  </div>
                  {product.isNew && (
                    <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      Nieuw
                    </div>
                  )}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-white text-secondary px-4 py-2 rounded-full font-medium">
                        Uitverkocht
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-primary font-medium capitalize">
                      {product.category.replace('-', ' ')}
                    </span>
                    <div className="flex items-center">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm text-secondary/70 ml-1">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-display font-semibold text-secondary mb-2 group-hover:text-primary transition-colors duration-200">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-secondary">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-secondary/50 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Link
                      href={`/winkel/${product.id}`}
                      className="flex-1 bg-primary text-secondary text-center py-3 rounded-full font-medium hover:bg-accent transition-colors duration-200"
                    >
                      Bekijk Details
                    </Link>
                    {product.inStock && (
                      <button className="px-4 py-3 bg-secondary text-white rounded-full hover:bg-secondary/90 transition-colors duration-200">
                        🛒
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-lg text-secondary/70">
                Geen producten gevonden in deze categorie.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
              Niet gevonden wat je zoekt?
            </h2>
            <p className="text-lg text-secondary/80 mb-8 max-w-2xl mx-auto">
              Onze custom service helpt je de perfecte pruik te creëren. 
              Van kleur tot lengte en stijl - alles is mogelijk.
            </p>
            <Link
              href="/winkel/op-maat-gemaakt"
              className="inline-block bg-white text-secondary px-8 py-4 rounded-full font-medium hover:bg-background transition-colors duration-200 shadow-luxury text-lg"
            >
              Ontdek Custom Service
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
