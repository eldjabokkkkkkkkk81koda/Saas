import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'ProductMonitor | Gestão Inteligente de Vendas e Estoque',
  description: 'Controle seu estoque, monitore as vendas e receba alertas automáticos baseados em Inteligência Artificial para alavancar seu negócio SaaS.',
  openGraph: {
    title: 'ProductMonitor',
    description: 'Gestão Inteligente de Vendas e Estoque',
    type: 'website',
  },
  themeColor: '#2563EB',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased bg-gray-50 text-gray-900`} suppressHydrationWarning>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
