import './globals.css';

export const metadata = {
  title: 'the origin. stores — Doomsday Collection | Drop 1',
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
