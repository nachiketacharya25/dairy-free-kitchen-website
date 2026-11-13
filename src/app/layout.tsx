import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { Analytics, CookieBanner } from '@/components/layout/Consent';
import { CartProvider } from '@/components/menu/CartProvider';
import { CartDrawer } from '@/components/menu/CartDrawer';
import { restaurantJsonLd, serializeJsonLd } from '@/lib/jsonld';
import { site } from '@/content/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const description =
  'Vegan, dairy-free kitchen in Fatehgunj, Vadodara. Artisan pasta, tofu wraps, appetisers and plant-based desserts. Order on Zomato or WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Vegan & Dairy-Free Restaurant in Vadodara`, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    title: `${site.name} — vegan & dairy-free, Vadodara`,
    description,
    url: '/',
  },
  twitter: { card: 'summary_large_image', title: site.name, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#294837',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${cormorant.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-[60] rounded-full bg-green px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(restaurantJsonLd()) }} />
        <CartProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
          <CartDrawer />
        </CartProvider>
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
