
import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

import './globals.css';
import Navbar from '@/components/Navbar';
import Providers from '@/components/Providers';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import Logo from '@/components/Logo';
import { SUPPORT_URL } from '@/lib/support';

import {
  SITE_NAME,
  SITE_URL,
  SITE_DESCRIPTION,
} from '@/lib/site';

const heading = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      'DonghuaWatch - Nonton Donghua Sub Indo Terbaru',
    template: '%s | DonghuaWatch',
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  category: 'entertainment',

  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },

  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE_NAME,
    title: 'DonghuaWatch - Nonton Donghua Sub Indo Terbaru',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'DonghuaWatch',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'DonghuaWatch - Nonton Donghua Sub Indo',
    description: SITE_DESCRIPTION,
    images: ['/og-default.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
      }
    : undefined,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141416',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Providers>
          <Navbar />

          <main className="min-h-[calc(100vh-4rem)] animate-fade-in">
            {children}
          </main>

          <footer className="mt-16 border-t border-line bg-surface/60">
            <div className="container-x grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <Logo />
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Informasi dan katalog donghua subtitle Indonesia. Gratis untuk semua, dibiayai oleh dukungan kalian.
                </p>
                <a
                  data-no-ad
                  href={SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-4 !py-2 text-xs"
                >
                  <Heart size={14} /> Dukung DonghuaWatch
                </a>
              </div>

              <nav aria-label="Navigasi footer" className="grid content-start gap-2 text-sm font-semibold text-muted">
                <span className="mb-1 text-xs font-extrabold uppercase tracking-wider text-ink">Jelajahi</span>
                <Link href="/" className="hover:text-gold">Beranda</Link>
                <Link href="/ongoing" className="hover:text-gold">Donghua Ongoing</Link>
                <Link href="/completed" className="hover:text-gold">Donghua Completed</Link>
                <Link href="/latest" className="hover:text-gold">Donghua Terbaru</Link>
                <Link href="/schedule" className="hover:text-gold">Jadwal Rilis</Link>
              </nav>

              <nav aria-label="Navigasi tambahan" className="grid content-start gap-2 text-sm font-semibold text-muted">
                <span className="mb-1 text-xs font-extrabold uppercase tracking-wider text-ink">Lainnya</span>
                <Link href="/genre" className="hover:text-gold">Genre Donghua</Link>
                <Link href="/az-list" className="hover:text-gold">Daftar A-Z</Link>
                <Link href="/support" className="hover:text-gold">Support</Link>
                <Link href="/privacy" className="hover:text-gold">Kebijakan Privasi</Link>
                <Link href="/terms" className="hover:text-gold">Syarat Layanan</Link>
              </nav>
            </div>
            <div className="border-t border-line py-4 text-center text-xs font-medium text-muted">
              © {new Date().getFullYear()} DonghuaWatch. Seluruh hak cipta konten dimiliki pemegang haknya masing-masing.
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
    }
