import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { GoogleTagManager } from '@next/third-parties/google';

export const metadata = {
  metadataBase: new URL('https://www.theoriginstores.com'),
  title: 'The Origin Stores | Doomsday Collection',
  description:
    'ORIGIN A Place Where Fashion Feels Like Art. Streetwear built the way art is made — considered, layered, made to last.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'The Origin Stores | Doomsday Collection',
    description: 'Oversized tees, quarter-zip jackets and hoodies. Drops 1, 2 and 3 now live.',
    url: '/',
    siteName: 'The Origin Stores',
    images: ['/images/hero-banner.jpg'],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/images/favicon.ico', sizes: 'any' },
      { url: '/images/icon.png', type: 'image/png' },
    ],
    apple: '/images/apple-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
        <GoogleTagManager gtmId="GTM-T5WCCMW9" />
      </body>
    </html>
  );
}