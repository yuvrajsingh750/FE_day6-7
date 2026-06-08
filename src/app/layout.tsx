import type { Metadata } from 'next';

import Header from '@/components/Header';
import { AppProviders } from '@/providers/AppProviders';

import './globals.css';

export const metadata: Metadata = {
  title: 'FE_day6-7',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <AppProviders>
          <Header />
          <main className="mx-auto max-w-4xl p-4">{children}</main>
        </AppProviders>
      </body>
    </html>
  );
}
