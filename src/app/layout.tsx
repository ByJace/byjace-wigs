import type { Metadata } from "next";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import "./globals.css";

export const metadata: Metadata = {
  title: "ByJace - Luxe Pruiken van Echt Haar",
  description: "Ontdek onze collectie luxe pruiken van echt haar. Kant-en-klaar en op maat gemaakte pruiken voor elke gelegenheid. Hoge kwaliteit, natuurlijke uitstraling.",
  keywords: "pruiken, echt haar, lace wigs, kant-en-klaar, op maat, luxe pruiken, haarverzorging",
  authors: [{ name: "ByJace" }],
  openGraph: {
    title: "ByJace - Luxe Pruiken van Echt Haar",
    description: "Ontdek onze collectie luxe pruiken van echt haar. Kant-en-klaar en op maat gemaakte pruiken voor elke gelegenheid.",
    type: "website",
    locale: "nl_NL",
    url: "https://byjace.nl",
    siteName: "ByJace",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://byjace.nl",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
