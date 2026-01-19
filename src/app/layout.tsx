import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { AppHeader } from '@/components/layout/header';
import { AppFooter } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider';
import { ComparisonProvider } from '@/context/comparison-context';

export const metadata: Metadata = {
  title: 'Exotic Escapes | Luxury All-Inclusive Travel Packages',
  description: 'Discover and book curated, all-inclusive luxury travel packages to the world\'s most breathtaking destinations. Get personalized AI recommendations and exclusive early-bird discounts.',
  keywords: 'luxury travel, all-inclusive packages, exotic destinations, travel deals, AI travel planner, vacation packages',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Montserrat:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased flex flex-col min-h-screen')}>
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
          >
          <ComparisonProvider>
            <AppHeader />
            <main className="flex-grow">{children}</main>
            <AppFooter />
            <Toaster />
          </ComparisonProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
