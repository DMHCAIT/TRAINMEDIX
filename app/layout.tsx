import type { Metadata } from 'next';
import React from 'react';
import Script from 'next/script';
import '../src/index.css';
import { AppProvider } from '../src/context/AppContext';
import { Navbar } from '../src/components/layout/Navbar';
import { Footer } from '../src/components/layout/Footer';
import { MetaPixelPageView } from '../src/components/analytics/MetaPixelPageView';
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
        <meta
          name="business-profile-verification"
          content="_1yAtwtgk6BY66vz2ADKmhOwTlbRcVws8v_HRkj2Jos"
        />
        <Script
          id="google-tag-manager"
          strategy="beforeInteractive"
          src="/gtm-init.js"
        />
        <Script
          id="meta-pixel"
          strategy="beforeInteractive"
          src="/meta-pixel.js"
        />
      </head>
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TWXTPWRH"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1707664661010797&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <MetaPixelPageView />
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
