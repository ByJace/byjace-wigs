'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      info: 'info@byjace.nl',
      link: 'mailto:info@byjace.nl'
    },
    {
      icon: '📱',
      title: 'Telefoon',
      info: '+31 20 123 4567',
      link: 'tel:+31201234567'
    },
    {
      icon: '📍',
      title: 'Adres',
      info: 'Amsterdam, Nederland',
      link: '#'
    },
    {
      icon: '🕐',
      title: 'Openingstijden',
      info: 'Ma-Vr: 9:00-18:00',
      link: '#'
    }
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
              Contact
            </h1>
            <p className="text-lg text-secondary/80 max-w-2xl mx-auto">
              Heb je vragen of wil je een afspraak maken? Neem contact met ons op!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-display font-bold text-secondary mb-8">
                Stuur ons een bericht
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary mb-2">
                    Naam *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-2">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-secondary mb-2">
                    Onderwerp *
                  </label>
                  <select
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Selecteer een onderwerp</option>
                    <option value="algemeen">Algemene vraag</option>
                    <option value="custom">Custom pruik aanvraag</option>
                    <option value="bestelling">Vraag over bestelling</option>
                    <option value="afspraak">Afspraak maken</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-secondary mb-2">
                    Bericht *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-secondary py-4 rounded-full font-medium hover:bg-accent transition-colors duration-200 shadow-soft"
                >
                  Verstuur Bericht
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-display font-bold text-secondary mb-8">
                Contactgegevens
              </h2>
              
              <div className="space-y-6 mb-12">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.title}
                    href={item.link}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="flex items-start p-6 bg-white rounded-xl shadow-soft hover:shadow-luxury transition-shadow duration-200"
                  >
                    <div className="text-4xl mr-4">{item.icon}</div>
                    <div>
                      <h3 className="font-display font-semibold text-secondary mb-1">
                        {item.title}
                      </h3>
                      <p className="text-secondary/70">{item.info}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8">
                <h3 className="text-2xl font-display font-bold text-secondary mb-4">
                  Showroom Bezoek
                </h3>
                <p className="text-secondary/80 mb-6 leading-relaxed">
                  Wil je onze pruiken graag in het echt zien en voelen? 
                  Maak een afspraak voor een persoonlijke consultatie in onze showroom.
                </p>
                <a
                  href="#"
                  className="inline-block bg-primary text-secondary px-6 py-3 rounded-full font-medium hover:bg-accent transition-colors duration-200"
                >
                  Boek Showroom Bezoek
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
