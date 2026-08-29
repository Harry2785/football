import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';
import QueryProvider from '@/components/providers/query-provider';

export const metadata: Metadata = {
  title: 'Football Fusion',
  description: 'Modern football intelligence dashboard inspired by live match tracking and transfer news.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
