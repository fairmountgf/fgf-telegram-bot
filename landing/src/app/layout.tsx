import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FGF Hot Shot — Run Hot Shots. Earn More. Stay Moving.',
  description:
    'The fastest-paying Hot Shot network in the country. Consistent loads, real rates, and no broker BS. Apply as a driver today.',
  keywords: 'hot shot trucking, owner operator, flatbed loads, gooseneck, freight dispatch',
  openGraph: {
    title: 'FGF Hot Shot — Run Hot Shots. Earn More. Stay Moving.',
    description:
      'High-paying loads. Fast dispatch. Dedicated support. Built for Hot Shot drivers.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-bg-primary text-white font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
