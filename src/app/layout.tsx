import type { Metadata } from 'next';
import { Inter, Playfair_Display, Vazirmatn } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  variable: '--font-fa',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Hüfel | Luxury Hardware & Architecture',
    template: '%s | Hüfel',
  },
  description: 'Hüfel is a global leader in luxury hardware, offering premium handles, hinges, drawer systems, and architectural solutions for the world\'s finest interiors.',
  keywords: ['luxury hardware', 'cabinet hardware', 'handles', 'hinges', 'drawer systems', 'architectural hardware', 'Hüfel', 'premium fittings'],
  authors: [{ name: 'Hüfel' }],
  creator: 'Hüfel',
  publisher: 'Hüfel GmbH',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hufel.com',
    siteName: 'Hüfel',
    title: 'Hüfel | Luxury Hardware & Architecture',
    description: 'Premium hardware solutions for the world\'s finest interiors.',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hüfel | Luxury Hardware & Architecture',
    description: 'Premium hardware solutions for the world\'s finest interiors.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${vazirmatn.variable}`}
      dir="ltr"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#1a1a1a" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1a1a',
              color: 'white',
              border: 'none',
              borderRadius: 0,
            },
          }}
        />
      </body>
    </html>
  );
}
