import type { Metadata, Viewport } from 'next';
import './globals.css';
import { EasyModeProvider } from '@/context/EasyModeContext';
import { EasyModeToggle } from '@/components/EasyModeToggle';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'EcoValor Igarapé - Recicle e ganhe Alimentos',
  description: 'Troque 4kg de recicláveis por 1kg de hortifruti na cidade de Igarapé/MG.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'EcoValor',
  },
};

export const viewport: Viewport = {
  themeColor: '#6AB04A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-body antialiased">
        <EasyModeProvider>
          <EasyModeToggle />
          <div className="min-h-screen flex flex-col">
            {children}
          </div>
          <Toaster />
        </EasyModeProvider>
      </body>
    </html>
  );
}
