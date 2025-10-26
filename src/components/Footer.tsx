import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: 'Kant-en-klaar', href: '/winkel/kant-en-klaar' },
      { name: 'Op maat gemaakt', href: '/winkel/op-maat-gemaakt' },
      { name: 'Accessoires', href: '/winkel/accessoires' },
      { name: 'Cadeaubonnen', href: '/cadeaubonnen' }
    ],
    info: [
      { name: 'Maattabel', href: '/informatie/maattabel' },
      { name: 'Capconstructies', href: '/informatie/capconstructies' },
      { name: 'FAQ', href: '/informatie/faq' },
      { name: 'Tutorials', href: '/informatie/tutorials' }
    ],
    company: [
      { name: 'Over ons', href: '/over-ons' },
      { name: 'Contact', href: '/contact' },
      { name: 'Verzending & Retour', href: '/verzending-retour' },
      { name: 'Privacybeleid', href: '/privacy' }
    ],
    social: [
      { name: 'Instagram', href: '#' },
      { name: 'Facebook', href: '#' },
      { name: 'TikTok', href: '#' },
      { name: 'YouTube', href: '#' }
    ]
  };

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-display font-bold mb-4">ByJace</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Luxe pruiken van echt haar, kant-en-klaar en op maat gemaakt. 
              Ontdek onze collectie en vind de perfecte look voor jou.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-white/60 hover:text-primary transition-colors duration-200"
                >
                  {social.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Winkel</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informatie */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Informatie</h4>
            <ul className="space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bedrijf */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Bedrijf</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="max-w-md mx-auto text-center">
            <h4 className="font-display font-semibold text-lg mb-2">Blijf op de hoogte</h4>
            <p className="text-white/80 mb-4">
              Ontvang exclusieve aanbiedingen en nieuwe collecties
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Je e-mailadres"
                className="flex-1 px-4 py-2 rounded-l-full text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary text-secondary px-6 py-2 rounded-r-full hover:bg-accent transition-colors duration-200 font-medium">
                Aanmelden
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm">
            © {currentYear} ByJace. Alle rechten voorbehouden.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-white/60 hover:text-primary text-sm transition-colors duration-200">
              Privacy
            </Link>
            <Link href="/terms" className="text-white/60 hover:text-primary text-sm transition-colors duration-200">
              Voorwaarden
            </Link>
            <Link href="/cookies" className="text-white/60 hover:text-primary text-sm transition-colors duration-200">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
