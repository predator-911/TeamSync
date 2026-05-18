import './globals.css';
import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Providers } from './providers';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <Providers>
          <main className='min-h-screen'>{children}</main>
          <Toaster richColors />
        </Providers>
      </body>
    </html>
  );
}
