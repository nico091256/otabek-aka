import './globals.css';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import PwaRegister from '../components/PwaRegister';
import { SITE_URL } from '../lib/i18n';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext', 'cyrillic-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap'
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap'
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Ezgu Amal — Bolalar uchun ochiq xayriya fondi', template: '%s | Ezgu Amal' },
  description: 'Davolanishga muhtoj bolalarga 100% shaffof va to‘g‘ridan-to‘g‘ri klinika hisobiga o‘tadigan xayriya platformasi.',
  manifest: '/manifest.webmanifest',
  openGraph: { siteName: 'Ezgu Amal', type: 'website', locale: 'uz_UZ' },
  twitter: { card: 'summary_large_image' },
  appleWebApp: { capable: true, title: 'Ezgu Amal', statusBarStyle: 'default' }
};

export const viewport = { themeColor: '#4B3F72', width: 'device-width', initialScale: 1 };

const themeScript = `(function(){try{document.documentElement.dataset.theme='light';}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className={`${plusJakartaSans.variable} ${inter.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans bg-white text-slateDark antialiased selection:bg-indigoBrand-soft selection:text-indigoBrand">
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
