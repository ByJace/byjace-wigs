'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CustomWigsPage() {
  const customServices = [
    {
      id: 1,
      name: 'Luxe Collectie',
      price: 'Vanaf €599',
      description: 'Onze premium custom service met de hoogste kwaliteit materialen en aandacht voor detail.',
      features: ['100% echt haar', 'Handgemaakte lace', 'Perfecte pasvorm', 'Lifetime ondersteuning'],
      image: '/placeholder-custom-1.jpg',
      isPopular: true
    },
    {
      id: 2,
      name: 'Custom Lace Wigs',
      price: 'Vanaf €399',
      description: 'Volledig op maat gemaakte lace front pruiken met jouw gewenste stijl en kleur.',
      features: ['Custom kleur', 'Lace front', 'Natuurlijke haarlijn', '2-3 weken levertijd'],
      image: '/placeholder-custom-2.jpg',
      isPopular: false
    },
    {
      id: 3,
      name: 'Maatwerk Kleuren',
      price: 'Vanaf €299',
      description: 'Personaliseer bestaande stijlen met jouw gewenste kleur en highlights.',
      features: ['Custom kleur', 'Ombre effecten', 'Highlights', '1-2 weken levertijd'],
      image: '/placeholder-custom-3.jpg',
      isPopular: false
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Consultatie',
      description: 'We bespreken jouw wensen, stijl en voorkeuren in een persoonlijk gesprek.',
      icon: '💬'
    },
    {
      step: 2,
      title: 'Metingen',
      description: 'We nemen nauwkeurige metingen van je hoofd voor de perfecte pasvorm.',
      icon: '📏'
    },
    {
      step: 3,
      title: 'Ontwerp',
      description: 'We maken een gedetailleerd ontwerp en tonen je een preview van je pruik.',
      icon: '🎨'
    },
    {
      step: 4,
      title: 'Productie',
      description: 'Onze experts maken je pruik met de hoogste kwaliteit materialen.',
      icon: '🔨'
    },
    {
      step: 5,
      title: 'Levering',
      description: 'Je pruik wordt zorgvuldig verpakt en binnen 2-3 weken geleverd.',
      icon: '📦'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-6">
                Op Maat Gemaakte{' '}
                <span className="text-primary">Pruiken</span>
              </h1>
              <p className="text-lg text-secondary/80 mb-8 leading-relaxed">
                Laat je droompruik werkelijkheid worden met onze custom service. 
                Van kleur tot stijl en pasvorm - alles wordt perfect op jouw wensen afgestemd.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="bg-primary text-secondary px-8 py-4 rounded-full font-medium hover:bg-accent transition-colors duration-200 shadow-luxury text-lg"
                >
                  Start Consultatie
                </Link>
                <Link
                  href="#services"
                  className="border-2 border-secondary text-secondary px-8 py-4 rounded-full font-medium hover:bg-secondary hover:text-background transition-colors duration-200 text-lg"
                >
                  Bekijk Services
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 shadow-luxury">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
                  <span className="text-6xl">👑</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Custom Services */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Onze Custom Services
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Kies de service die het beste bij jouw wensen en budget past.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {customServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-luxury transition-shadow duration-200 relative ${
                  service.isPopular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {service.isPopular && (
                  <div className="absolute top-4 right-4 bg-primary text-secondary px-3 py-1 rounded-full text-sm font-medium">
                    Populair
                  </div>
                )}
                
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-6xl">💇‍♀️</span>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-display font-semibold text-secondary mb-2">
                    {service.name}
                  </h3>
                  <p className="text-lg font-bold text-primary mb-4">
                    {service.price}
                  </p>
                  <p className="text-secondary/70 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-secondary/70">
                        <span className="text-primary mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    href="/contact"
                    className="block w-full bg-primary text-secondary text-center py-3 rounded-full font-medium hover:bg-accent transition-colors duration-200"
                  >
                    Start Nu
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Hoe Werkt Onze Custom Service?
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Van eerste consultatie tot levering - we begeleiden je door het hele proces.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary text-secondary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {step.step}
                  </div>
                  <div className="text-4xl mb-4">{step.icon}</div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary/30 transform translate-x-4"></div>
                  )}
                </div>
                <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                  {step.title}
                </h3>
                <p className="text-secondary/70 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
              Klaar voor je Droompruik?
            </h2>
            <p className="text-lg text-secondary/80 mb-8 max-w-2xl mx-auto">
              Boek een gratis consultatie en ontdek wat er mogelijk is. 
              Onze experts helpen je de perfecte pruik te creëren.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-secondary px-8 py-4 rounded-full font-medium hover:bg-background transition-colors duration-200 shadow-luxury text-lg"
              >
                Boek Consultatie
              </Link>
              <Link
                href="/inspiratie"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-secondary transition-colors duration-200 text-lg"
              >
                Bekijk Inspiratie
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
