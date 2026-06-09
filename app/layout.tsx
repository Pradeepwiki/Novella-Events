import type { Metadata, Viewport } from 'next';
import {
  Poppins,
  Playfair_Display,
  Caveat_Brush,
  Bodoni_Moda,
} from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});
const caveat = Caveat_Brush({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-caveat-brush',
  display: 'swap',
});
const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  variable: '--font-bodoni-moda',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Portfolio Photographer — Premium Interactive Web Section — Motion',
  description:
    'A photography portfolio reel that breaks formation. Drag, wheel, or fling — thumbnails parade past and explode into compositions mid-stage.',
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// Theme bootstrap: defaults to dark (matches original meta theme-color #0a0a0a),
// honours a stored preference, mirrors the original theme-init runtime.
const themeInit = `
(function(){
  try {
    var s = localStorage.getItem('theme');
    var t = s || 'light';
    if (t === 'system') {
      t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${poppins.variable} ${playfair.variable} ${caveat.variable} ${bodoni.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
