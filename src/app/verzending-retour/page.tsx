'use client';

import { motion } from 'framer-motion';

export default function ShippingReturnsPage() {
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
              Verzending & Retour
            </h1>
            <p className="text-lg text-secondary/80 max-w-2xl mx-auto">
              Alles wat je moet weten over verzending, levering en ons retourbeleid.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-soft p-8 mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-secondary mb-6">
              Verzending
            </h2>
            
            <div className="space-y-6 text-secondary/80">
              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Gratis Verzending
                </h3>
                <p className="leading-relaxed">
                  Wij bieden gratis verzending aan op alle bestellingen boven €50 binnen Nederland. 
                  Voor bestellingen onder €50 rekenen we €5,95 verzendkosten.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Levertijden
                </h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Kant-en-klare pruiken: 2-3 werkdagen</li>
                  <li>Op maat gemaakte pruiken: 2-3 weken</li>
                  <li>Accessoires: 1-2 werkdagen</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Internationale Verzending
                </h3>
                <p className="leading-relaxed">
                  We verzenden wereldwijd. Verzendkosten en levertijden variëren per land. 
                  Deze worden berekend bij het afrekenen.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Track & Trace
                </h3>
                <p className="leading-relaxed">
                  Zodra je bestelling is verzonden, ontvang je een Track & Trace code 
                  waarmee je je pakket kunt volgen.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-soft p-8 mb-12"
          >
            <h2 className="text-3xl font-display font-bold text-secondary mb-6">
              Retourbeleid
            </h2>
            
            <div className="space-y-6 text-secondary/80">
              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  30 Dagen Retourrecht
                </h3>
                <p className="leading-relaxed mb-4">
                  Niet tevreden? Je kunt je bestelling binnen 30 dagen retourneren voor 
                  een volledige terugbetaling. De pruik moet ongedragen en in originele staat zijn.
                </p>
                <p className="text-sm italic">
                  Let op: Op maat gemaakte pruiken kunnen niet geretourneerd worden vanwege 
                  hun gepersonaliseerde aard.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Hoe Retourneren?
                </h3>
                <ol className="space-y-2 list-decimal list-inside">
                  <li>Neem contact met ons op via info@byjace.nl</li>
                  <li>Je ontvangt een retourlabel en instructies</li>
                  <li>Pak de pruik zorgvuldig in</li>
                  <li>Verstuur het pakket naar ons retouradres</li>
                  <li>Zodra we de retour ontvangen, verwerken we je terugbetaling binnen 5-7 werkdagen</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Ruilen
                </h3>
                <p className="leading-relaxed">
                  Wil je graag ruilen voor een andere maat of kleur? Neem contact met ons op 
                  en we helpen je graag verder.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-secondary mb-3">
                  Beschadigde of Defecte Producten
                </h3>
                <p className="leading-relaxed">
                  Mocht je product beschadigd of defect zijn, neem dan direct contact met ons op. 
                  We lossen dit binnen 24 uur voor je op met een vervanging of terugbetaling.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-display font-bold text-secondary mb-4">
              Vragen over Verzending of Retour?
            </h3>
            <p className="text-secondary/80 mb-6">
              Ons klantenservice team staat klaar om je te helpen.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-secondary px-8 py-3 rounded-full font-medium hover:bg-background transition-colors duration-200 shadow-luxury"
            >
              Neem Contact Op
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
