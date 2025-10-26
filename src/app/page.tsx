'use client';

import Link from 'next/link';
import ScrollSection from '@/components/ScrollSection';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

export default function Home() {
  useSmoothScroll();

  const featuredProducts = [
    {
      id: 1,
      name: 'Luxe Blonde Lace Front',
      price: '€299',
      image: '/placeholder-wig-1.jpg',
      category: 'Ready-to-Wear'
    },
    {
      id: 2,
      name: 'Ombre Bob Style',
      price: '€249',
      image: '/placeholder-wig-2.jpg',
      category: 'Ready-to-Wear'
    },
    {
      id: 3,
      name: 'Custom Lace Wig',
      price: 'From €399',
      image: '/placeholder-wig-3.jpg',
      category: 'Custom Made'
    }
  ];

  const features = [
    {
      icon: '✨',
      title: '100% Real Hair',
      description: 'All our wigs are made from premium real hair for a natural look and feel.'
    },
    {
      icon: '🎨',
      title: 'Custom Made',
      description: 'Personalize your wig with our custom service for the perfect fit and style.'
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Ready-to-wear wigs within 2-3 business days, custom wigs within 2-3 weeks.'
    },
    {
      icon: '💎',
      title: 'Luxury Quality',
      description: 'Handcrafted wigs with attention to detail and lasting durability.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("/page-background.png")'
          }}
        ></div>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - empty space for background image */}
            <div className="hidden lg:block"></div>
            
            {/* Right side - text content positioned lower */}
            <ScrollSection animationType="slideLeft" delay={0.4} className="relative">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 shadow-luxury">
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                  Luxury Wigs of{' '}
                  <span className="text-primary">Real Hair</span>
                </h1>
                <p className="text-lg text-white/90 mb-8 leading-relaxed">
                  Discover our collection of premium wigs, ready-to-wear and custom made. 
                  Find the perfect look for every occasion with our handcrafted collection.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    href="/shop"
                    className="bg-primary text-secondary px-8 py-4 rounded-full font-medium hover:bg-accent transition-colors duration-200 shadow-luxury text-lg"
                  >
                    Shop Now
                  </Link>
                  <Link
                    href="/book-appointment"
                    className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-secondary transition-colors duration-200 text-lg"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollSection animationType="fade" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Why Choose ByJace?
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              We offer the highest quality wigs with attention to detail and durability.
            </p>
          </ScrollSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollSection
                key={feature.title}
                animationType="scale"
                delay={index * 0.1}
                className="text-center p-6 rounded-xl hover:shadow-soft transition-shadow duration-200"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary/70 leading-relaxed">
                  {feature.description}
                </p>
              </ScrollSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollSection animationType="slideUp" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Featured Collection
            </h2>
            <p className="text-lg text-secondary/70 max-w-2xl mx-auto">
              Discover our most popular wigs, carefully selected for quality and style.
            </p>
          </ScrollSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <ScrollSection
                key={product.id}
                animationType="slideUp"
                delay={index * 0.1}
                className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-luxury transition-shadow duration-200"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-6xl">💇‍♀️</span>
                </div>
                <div className="p-6">
                  <span className="text-sm text-primary font-medium">{product.category}</span>
                  <h3 className="text-xl font-display font-semibold text-secondary mt-2 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-secondary mb-4">{product.price}</p>
                  <Link
                    href="/shop"
                    className="block w-full bg-primary text-secondary text-center py-3 rounded-full font-medium hover:bg-accent transition-colors duration-200"
                  >
                    View Product
                  </Link>
                </div>
              </ScrollSection>
            ))}
          </div>

          <ScrollSection animationType="scale" delay={0.4} className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-block bg-secondary text-white px-8 py-4 rounded-full font-medium hover:bg-secondary/90 transition-colors duration-200 text-lg"
            >
              View All Products
            </Link>
          </ScrollSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/90"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollSection animationType="fade" delay={0.2}>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-6">
              Ready to Transform Your Look?
            </h2>
            <p className="text-lg text-secondary/80 mb-8 max-w-2xl mx-auto">
              Discover our collection and find the perfect wig for you. 
              Free shipping on orders over €50 and 30-day return policy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/shop"
                className="bg-white text-secondary px-8 py-4 rounded-full font-medium hover:bg-background transition-colors duration-200 shadow-luxury text-lg"
              >
                Start Shopping
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-secondary transition-colors duration-200 text-lg"
              >
                Contact Us
              </Link>
            </div>
          </ScrollSection>
        </div>
      </section>
    </div>
  );
}
