import type { Metadata } from 'next';
import React from 'react';
import Script from 'next/script';
import '../src/index.css';
import { AppProvider } from '../src/context/AppContext';
import { Navbar } from '../src/components/layout/Navbar';
import { Footer } from '../src/components/layout/Footer';
// import { WhatsAppWidget } from '../src/components/support/WhatsAppWidget'; // TODO: Hidden for now

export const metadata: Metadata = {
  title: 'TrainMedix | Hospital Clinical Training Platform',
  description: 'Book clinical rotations across 11 medical specialties in leading tertiary hospitals in India.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          id="google-tag-manager"
          strategy="beforeInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WLJKK63Q"
        />
        <Script
          id="google-tag-manager-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WLJKK63Q"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <AppProvider>
          <div className="min-h-screen flex flex-col justify-between">
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
            {/* <WhatsAppWidget /> Hidden for now */}
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
