import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BookBoss - Free Book Tools for Readers, Writers & Students',
  description: 'BookBoss offers free AI-powered book tools including word counter, book summary generator, genre detector, and more. Perfect for readers, writers and students.',
  keywords: 'book tools, word counter, book summary generator, reading time calculator, genre detector, book name generator, free writing tools',
  openGraph: {
    title: 'BookBoss - Free Book Tools for Readers, Writers & Students',
    description: 'Free AI-powered book tools for readers, writers, and students.',
    type: 'website',
    url: 'https://bookboss.in/',
    siteName: 'BookBoss',
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <meta name="google-site-verification" content="MtphvedwJ14pr3xH5hKRVzHv97W0upV9jANMaV4UBqU" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7644639891652649" crossOrigin="anonymous"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body suppressHydrationWarning className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
