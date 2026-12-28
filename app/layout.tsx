import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Motion from '@/components/motion/Motion';
import { site } from '@/config/site';
import { profile } from '@/config/profile';
import '@/styles/base.css';
import '@/styles/home.css';
import '@/styles/pages.css';

const sans = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-standard-normal.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});
const mono = localFont({
  src: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-plex',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s — ' + profile.name },
  description: site.description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: ['creative computing', 'systems thinking', 'software engineering', 'AI agents', profile.name],
  alternates: { types: { 'application/rss+xml': site.url + '/feed.xml' } },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: '#f8f8f5', colorScheme: 'light' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + ' ' + mono.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
