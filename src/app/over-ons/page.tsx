'use client';

import { motion } from 'framer-motion';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Jace van der Berg',
      role: 'Oprichter & Hoofdontwerper',
      image: '/placeholder-team-1.jpg',
      description: 'Met 15 jaar ervaring in de pruikenindustrie heeft Jace een passie voor het creëren van natuurlijke, luxe pruiken.'
    },
    {
      name: 'Sarah de Vries',
      role: 'Senior Stylist',
      image: '/placeholder-team-2.jpg',
      description: 'Sarah is gespecialiseerd in custom styling en helpt klanten de perfecte look te vinden.'
    },
    {
      name: 'Lisa Chen',
      role: 'Kwaliteitsmanager',
      image: '/placeholder-team-3.jpg',
      description: 'Lisa zorgt ervoor dat elke pruik die onze werkplaats verlaat voldoet aan de hoogste kwaliteitsstandaarden.'
    }
  ];

  const values = [
    {
      icon: '💎',
      title: 'Kwaliteit',
      description: 'We gebruiken alleen de beste materialen en technieken voor onze pruiken.'
    },
    {
      icon: '🤝',
      title: 'Vertrouwen',
      description: 'Onze klanten vertrouwen ons voor hun belangrijkste momenten en looks.'
    },
    {
      icon: '🎨',
      title: 'Creativiteit',
      description: 'We omarmen innovatie en creativiteit in elk ontwerp.'
    },
    {
      icon: '❤️',
      title: 'Passie',
      description: 'Onze liefde voor het vak zie je terug in elk detail van onze pruiken.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-secondary mb-6">
              Over <span className="text-primary">ByJace</span>
            </h1>
            <p className="text-lg text-secondary/80 max-w-3xl mx-auto leading-relaxed">
              Sinds 2010 creëren we luxe pruiken van echt haar die vrouwen helpen 
              hun zelfvertrouwen te vinden en hun droomlook te realiseren. 
              Elke pruik vertelt een verhaal van vakmanschap, passie en aandacht voor detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
                Ons Verhaal
              </h2>
              <div className="space-y-4 text-secondary/80 leading-relaxed">
                <p>
                  ByJace begon als een droom van oprichter Jace van der Berg, die zelf ervaring had 
                  met haarverlies en de uitdagingen van het vinden van kwalitatief goede pruiken.
                </p>
                <p>
                  Gefrustreerd door de beperkte opties op de markt, besloot Jace om zelf pruiken 
                  te gaan maken die niet alleen natuurlijk uitzagen, maar ook comfortabel zaten 
                  en lang meegingen.
                </p>
                <p>
                  Wat begon als een kleine thuiswerkplaats is uitgegroeid tot een gerenommeerd 
                  bedrijf dat jaarlijks duizenden vrouwen helpt hun zelfvertrouwen terug te vinden 
                  door middel van prachtige, op maat gemaakte pruiken.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 shadow-luxury">
                <div className="aspect-square bg-white/50 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <span className="text-6xl">🏭</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Onze Waarden
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Deze principes leiden ons in alles wat we doen en maken ByJace tot wat het is.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-xl shadow-soft hover:shadow-luxury transition-shadow duration-200"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Ons Team
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Ontmoet de gepassioneerde professionals achter ByJace.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-background rounded-2xl p-8 shadow-soft hover:shadow-luxury transition-shadow duration-200"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-display font-semibold text-secondary mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-secondary/70 leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              ByJace in Cijfers
            </h2>
            <p className="text-lg text-secondary/80 max-w-2xl mx-auto">
              Onze impact en groei door de jaren heen.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Tevreden Klanten' },
              { number: '15+', label: 'Jaar Ervaring' },
              { number: '50+', label: 'Landen Wereldwijd' },
              { number: '99%', label: 'Tevredenheidscijfer' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-secondary/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
              Word Onderdeel van Ons Verhaal
            </h2>
            <p className="text-lg text-secondary/80 mb-8 max-w-2xl mx-auto">
              Laat ons je helpen je droomlook te vinden. Ontdek onze collectie 
              of maak een afspraak voor een persoonlijk consult.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/winkel"
                className="bg-primary text-secondary px-8 py-4 rounded-full font-medium hover:bg-accent transition-colors duration-200 shadow-luxury text-lg"
              >
                Bekijk Collectie
              </a>
              <a
                href="/contact"
                className="border-2 border-secondary text-secondary px-8 py-4 rounded-full font-medium hover:bg-secondary hover:text-background transition-colors duration-200 text-lg"
              >
                Contact Opnemen
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
