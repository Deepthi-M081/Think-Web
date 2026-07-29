import type { Metadata, Viewport } from 'next';
import { Outfit, JetBrains_Mono, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Preloader from '@/components/Preloader';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-heading', weight: ['300', '400', '600', '700', '800', '900'] });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '500', '600'] });
const inter = Inter({ subsets: ['latin'], variable: '--font-body', weight: ['300', '400', '500', '600', '700'] });

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://thinkwebservice.vercel.app'),
  title: {
    default: 'DeepThinkWeb | We Build the Web, Differently',
    template: '%s | DeepThinkWeb'
  },
  description: 'DeepThinkWeb is a bold web development agency blending performance, design, and startup mindset. We create high-end, scalable digital experiences.',
  openGraph: {
    title: 'DeepThinkWeb | We Build the Web, Differently',
    description: 'DeepThinkWeb is a Startup web development agency blending performance, design, and startup mindset. We create high-end, scalable digital experiences.',
    url: 'https://thinkwebservice.vercel.app',
    siteName: 'DeepThinkWeb',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeepThinkWeb | We Build the Web, Differently',
    description: 'DeepThinkWeb is a startup web development agency blending performance, design, and startup mindset.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} ${jetBrainsMono.variable}`}>
        <Preloader />
        <Header />
        {children}
      </body>
    </html>
  );
}
