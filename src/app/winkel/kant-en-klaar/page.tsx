'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function ReadyMadeWigsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'Alle Stijlen' },
    { id: 'blonde', name: 'Blonde Pruiken' },
    { id: 'bruin', name: 'Bruine & Ombre' },
    { id: 'lace-front', name: 'Lace Front' },
    { id: 'bob', name: 'Kort & Bob' }
  ];

  const products = [
    {
      id: 1,
      name: 'Luxe Blonde Lace Front',
      price: '€299',
      originalPrice: '€349',
      image: '/placeholder-wig-1.jpg',
      category: 'blonde',
      length: 'Lange lengte',
      hairType: 'Echt haar',
      capSize: 'M',
      rating: 4.9,
      reviews: 127,
      inStock: true,
      isNew: true,
      description: 'Prachtige blonde lace front pruik met natuurlijke haarlijn en volumineuze styling.'
    },
    {
      id: 2,
      name: 'Ombre Bob Style',
      price: '€249',
      originalPrice: null,
      image: '/placeholder-wig-2.jpg',
      category: 'bob',
      length: 'Bob lengte',
      hairType: 'Echt haar',
      capSize: 'M',
      rating: 4.8,
      reviews: 89,
      inStock: true,
      isNew: false,
      description: 'Moderne bob met prachtige ombre kleurverloop van donker naar licht.'
    },
    {
      id: 3,
      name: 'Bruine Lace Front',
      price: '€279',
      originalPrice: '€329',
      image: '/placeholder-wig-3.jpg',
      category: 'bruin',
      length: 'Lange lengte',
      hairType: 'Echt haar',
      capSize: 'L',
      rating: 4.7,
      reviews: 156,
      inStock: true,
      isNew: false,
      description: 'Elegante bruine lace front pruik met natuurlijke glans en zachte textuur.'
    },
    {
      id: 4,
      name: 'Platinum Blonde Lace',
      price: '€319',
      originalPrice: null,
      image: '/placeholder-wig-4.jpg',
      category: 'blonde',
      length: 'Lange lengte',
      hairType: 'Echt haar',
      capSize: 'M',
      rating: 4.9,
      reviews: 78,
      inStock: true,
      isNew: true,
      description: 'Stunning platinum blonde lace front met perfecte haarlijn en volumineuze styling.'
    },
    {
      id: 5,
      name: 'Korte Bob Style',
      price: '€199',
      originalPrice: '€249',
      image: '/placeholder-wig-5.jpg',
      category: 'bob',
      length: 'Korte bob',
      hairType: 'Echt haar',
      capSize: 'S',
      rating: 4.6,
      reviews: 203,
      inStock: true,
      isNew: false,
      description: 'Praktische korte bob perfect voor dagelijks gebruik met natuurlijke beweging.'
    },
    {
      id: 6,
      name: 'Ombre Lace Front',
      price: '€289',
      originalPrice: null,
      image: '/placeholder-wig-6.jpg',
      category: 'bruin',
      length: 'Lange lengte',
      hairType: 'Echt haar',
      capSize: 'M',
      rating: 4.8,
      reviews: 134,
      inStock: true,
      isNew: false,
      description: 'Prachtige ombre lace front met natuurlijke kleurverloop en volumineuze styling.'
    }
  ];

  const filteredProducts = selectedFilter === 'all' 
    ? products 
    : products.filter(product => product.category === selectedFilter);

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
              Kant-en-klare Pruiken
            </h1>
            <p className="text-lg text-secondary/80 max-w-2xl mx-auto">
              Klaar om te dragen! Onze kant-en-klare collectie biedt prachtige pruiken 
              die direct geleverd kunnen worden. Perfect voor als je snel een nieuwe look wilt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                  selectedFilter === filter.id
                    ? 'bg-primary text-secondary'
                    : 'bg-white text-secondary border-2 border-primary/20 hover:border-primary'
                }`}
              >
                {filter.name}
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
                    <span className="text-sm text-primary font-medium">
                      {product.length}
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
                  
                  <p className="text-sm text-secondary/70 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-secondary">
                        {product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-lg text-secondary/50 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-secondary/70">
                      Maat: {product.capSize}
                    </div>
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

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Waarom Kant-en-klare Pruiken?
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Perfect voor als je snel een nieuwe look wilt zonder wachttijd.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                Snelle Levering
              </h3>
              <p className="text-secondary/70">
                Binnen 2-3 werkdagen bij je thuis. Geen wachttijd, direct genieten van je nieuwe look.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                Klaar om te Dragen
              </h3>
              <p className="text-secondary/70">
                Professioneel gestyled en klaar voor gebruik. Geen extra styling nodig.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                Hoge Kwaliteit
              </h3>
              <p className="text-secondary/70">
                Alle pruiken zijn gemaakt van premium echt haar met aandacht voor detail.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
