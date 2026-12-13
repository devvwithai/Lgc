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
  title: 'Legacy Cloud — Premium VPS, Dedicated, Game & Bot Hosting',
  description:
    'Legacy Cloud delivers high-performance VPS hosting, dedicated servers, low-latency game servers, bot hosting, VDS, Minecraft, Lavalink, AI servers, web hosting, and domains.',
  openGraph: {
    title: 'Legacy Cloud — Premium VPS, Dedicated, Game & Bot Hosting',
    description:
      'Legacy Cloud delivers high-performance VPS hosting, dedicated servers, low-latency game servers, bot hosting, VDS, Minecraft, Lavalink, AI servers, web hosting, and domains.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Legacy Cloud — Premium VPS, Dedicated, Game & Bot Hosting',
    description:
      'Legacy Cloud delivers high-performance VPS hosting, dedicated servers, low-latency game servers, bot hosting, VDS, Minecraft, Lavalink, AI servers, web hosting, and domains.',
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
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${dmSans.variable} scroll-smooth overflow-x-clip max-w-full`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#121214] text-white font-sans antialiased selection:bg-[#9B5CFF]/30 selection:text-white overflow-x-clip w-full max-w-full"
      >
        {children}
      </body>
    </html>
  );
}
