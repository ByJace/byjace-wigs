'use client';

import { motion } from 'framer-motion';

export default function InspirationPage() {
  const lookbookImages = [
    { id: 1, category: 'Blonde Styles', image: '/placeholder-lookbook-1.jpg' },
    { id: 2, category: 'Bob Styles', image: '/placeholder-lookbook-2.jpg' },
    { id: 3, category: 'Long Hair', image: '/placeholder-lookbook-3.jpg' },
    { id: 4, category: 'Ombre', image: '/placeholder-lookbook-4.jpg' },
    { id: 5, category: 'Custom', image: '/placeholder-lookbook-5.jpg' },
    { id: 6, category: 'Natural', image: '/placeholder-lookbook-6.jpg' },
  ];

  const customerPhotos = [
    { id: 1, name: 'Maria', location: 'Amsterdam' },
    { id: 2, name: 'Sophie', location: 'Rotterdam' },
    { id: 3, name: 'Emma', location: 'Utrecht' },
    { id: 4, name: 'Lisa', location: 'Den Haag' },
  ];

  const tips = [
    {
      title: 'Onderhoud Tips',
      description: 'Leer hoe je je pruik optimaal onderhoudt voor een langere levensduur.',
      icon: '✨'
    },
    {
      title: 'Styling Guide',
      description: 'Ontdek verschillende manieren om je pruik te stylen voor elke gelegenheid.',
      icon: '💇‍♀️'
    },
    {
      title: 'Kleur Trends 2025',
      description: 'De populairste haarkleuren en trends van dit moment.',
      icon: '🎨'
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-br from-primary/10 to-accent/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
              Inspiratie
            </h1>
            <p className="text-lg text-secondary/80 max-w-2xl mx-auto">
              Laat je inspireren door onze lookbook, klantfoto&apos;s en styling tips.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Lookbook */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Lookbook
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Professionele fotografie van onze mooiste pruiken en stijlen.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lookbookImages.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden cursor-pointer hover:shadow-luxury transition-shadow duration-200"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl">💇‍♀️</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-end p-6">
                  <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Photos */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Klantenfoto&apos;s
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Echte mensen, echte resultaten. Bekijk hoe onze klanten hun pruiken dragen.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {customerPhotos.map((customer, index) => (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-luxury transition-shadow duration-200"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-5xl">👤</span>
                </div>
                <div className="p-4 text-center">
                  <p className="font-semibold text-secondary">{customer.name}</p>
                  <p className="text-sm text-secondary/70">{customer.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-secondary/70 mb-4">
              Deel jouw foto met #ByJaceWigs en word gefeatured!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trends & Tips */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Trends & Tips
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Blijf op de hoogte van de laatste trends en krijg waardevolle styling tips.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background rounded-2xl p-8 shadow-soft hover:shadow-luxury transition-shadow duration-200"
              >
                <div className="text-5xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                  {tip.title}
                </h3>
                <p className="text-secondary/70 leading-relaxed mb-6">
                  {tip.description}
                </p>
                <a href="#" className="text-primary font-medium hover:text-accent transition-colors duration-200">
                  Lees meer →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
