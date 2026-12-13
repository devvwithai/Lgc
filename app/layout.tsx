import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Innotec — Your Partner for Comprehensive IT Solutions',
  description:
    'Your partner for comprehensive IT solutions — custom software development, cloud computing, cybersecurity, and AI integration.',
  openGraph: {
    title: 'Innotec — Your Partner for Comprehensive IT Solutions',
    description:
      'Your partner for comprehensive IT solutions — custom software development, cloud computing, cybersecurity, and AI integration.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Innotec — Your Partner for Comprehensive IT Solutions',
    description:
      'Your partner for comprehensive IT solutions — custom software development, cloud computing, cybersecurity, and AI integration.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} scroll-smooth overflow-x-hidden max-w-full`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#121214] text-white font-sans antialiased selection:bg-[#9B5CFF]/30 selection:text-white overflow-x-hidden w-full max-w-full"
      >
        {children}
      </body>
    </html>
  );
}
