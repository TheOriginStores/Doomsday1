import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.theoriginstores.com'),
  title: 'The Origin Stores | Doomsday Collection',
  description:
    'ORIGIN A Place Where Fashion Feels Like Art. Streetwear built the way art is made — considered, layered, made to last.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
    verification: { google: 'google-site-verification: google152b12ab7baf2f8f.html' },
  openGraph: {
    title: 'The Origin Stores | Doomsday Collection',
    description: 'Oversized tees and quarter-zip jackets. Drop 1 and Drop 2 now live.',
    url: '/',
    siteName: 'The Origin Stores',
    images: ['/images/hero-banner.jpg'],
    type: 'website',
  },
  icons: {
    icon: [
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
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}