# ByJace - Luxe Pruiken E-commerce Website

Een moderne, Nederlandse e-commerce website voor luxe pruiken van echt haar. Gebouwd met Next.js, TypeScript en Tailwind CSS.

## 🌟 Features

- **Modern Design**: Luxe champagne/nude kleurenpalet met zachte schaduwen en afgeronde hoeken
- **Volledig Responsive**: Optimaal op alle apparaten
- **SEO Geoptimaliseerd**: next-seo en next-sitemap voor optimale vindbaarheid
- **Smooth Animaties**: Framer Motion voor vloeiende overgangen
- **Nederlandse Content**: Volledig in het Nederlands met SEO-vriendelijke content

## 🎨 Design

### Kleurenpalet
- **Primair (Champagne Beige)**: `#E5C7A1`
- **Secundair (Donkerbruin)**: `#3B2E2A`
- **Achtergrond (Ivoorwit)**: `#FAF7F2`
- **Accent (Roségoud)**: `#D9A79C`

### Typografie
- **Koppen**: Playfair Display
- **Tekst**: Inter

## 📁 Sitemap

```
├── Home (/)
├── Winkel (/winkel)
│   ├── Kant-en-klaar (/winkel/kant-en-klaar)
│   ├── Op maat gemaakt (/winkel/op-maat-gemaakt)
│   └── Accessoires (/winkel/accessoires)
├── Inspiratie (/inspiratie)
├── Informatie (/informatie)
├── Over ons (/over-ons)
├── Contact (/contact)
└── Verzending & Retour (/verzending-retour)
```

## 🚀 Getting Started

### Installatie

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

### Build voor Productie

```bash
npm run build
npm run start
```

## 📦 Tech Stack

- **Framework**: Next.js 15.5.6
- **Styling**: Tailwind CSS 4
- **Animaties**: Framer Motion
- **SEO**: next-seo + next-sitemap
- **TypeScript**: Voor type safety
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 🔧 Project Structuur

```
src/
├── app/
│   ├── layout.tsx          # Root layout met header/footer
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # Dynamic sitemap
│   ├── robots.ts           # Robots.txt
│   ├── winkel/             # Shop pages
│   ├── inspiratie/         # Inspiration page
│   ├── over-ons/           # About page
│   ├── contact/            # Contact page
│   └── verzending-retour/  # Shipping & Returns
└── components/
    ├── Header.tsx          # Navigation header
    └── Footer.tsx          # Site footer
```

## 🌐 SEO

- **Automatische Sitemap**: Gegenereerd via next-sitemap
- **Meta Tags**: Geoptimaliseerd voor elke pagina
- **Open Graph**: Social media previews
- **Structured Data**: JSON-LD schemas (klaar voor implementatie)
- **Nederlandse Keywords**: Geoptimaliseerd voor Nederlandse zoektermen

## 📱 Deployment

Deze website is geoptimaliseerd voor deployment op Vercel:

```bash
# Deploy naar Vercel
npm run build
```

De sitemap wordt automatisch gegenereerd na elke build via het `postbuild` script.

## 🎯 Features per Pagina

### Homepage
- Hero sectie met CTA buttons
- Features sectie (4 USPs)
- Uitgelichte producten grid
- Call-to-action sectie

### Winkel Pagina's
- Product filtering
- Product cards met ratings
- Responsive grid layout
- "Nieuw" badges
- Voorraad indicatie

### Custom Service Pagina
- Service vergelijking
- 5-stappen proces visualisatie
- Populaire service highlighting

### Over Ons
- Bedrijfsverhaal
- Team sectie
- Waarden showcase
- Bedrijfsstatistieken

### Contact
- Contactformulier
- Contactgegevens cards
- Showroom informatie

### Inspiratie
- Lookbook grid
- Klantenfoto's
- Trends & tips sectie

## 🎨 Customization

### Kleuren aanpassen
Bewerk `tailwind.config.js`:

```javascript
colors: {
  primary: '#E5C7A1',
  secondary: '#3B2E2A',
  background: '#FAF7F2',
  accent: '#D9A79C',
}
```

### Fonts aanpassen
Bewerk de Google Fonts import in `src/app/globals.css`

## 📄 License

© 2025 ByJace. Alle rechten voorbehouden.

## 🤝 Support

Voor vragen of support, neem contact op via info@byjace.nl
