
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/Chatbot';
import { EditModeProvider } from '@/hooks/use-edit-mode';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { getChatbotFeatureState } from '@/app/admin/goat/actions';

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled: isChatbotEnabled } = await getChatbotFeatureState();

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&family=Inter:wght@400;600&display=swap" rel="stylesheet" />
        {/* The GoogleAnalytics component will add the GA script to the head */}
        <GoogleAnalytics />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <EditModeProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            {isChatbotEnabled && <Chatbot />}
            <Footer />
            <Toaster />
        </EditModeProvider>
      </body>
    </html>
  );
}
