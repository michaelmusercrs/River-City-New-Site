import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'River City Roofing Solutions',
  description: 'Modernized Roofing Solutions for Your Home. We specialize in roof repair, roof replacement, shingles, storm damage, insurance claims, residential and commercial roofing, and chimney repair.',
  keywords: [
    'roofing',
    'roof repair',
    'shingles',
    'storm damage',
    'insurance claims',
    'residential roofing',
    'commercial roofing',
    'chimney repair',
    'roof replacement',
    'roofing contractor',
    'local roofer',
    'Decatur roofer',
    'Huntsville roofer',
    'Madison roofer',
    'Athens roofer',
    'Owens Crossroads roofer',
    'Cullman roofer'
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
