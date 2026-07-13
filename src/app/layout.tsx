import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { AuthProvider } from '@/context/AuthContext';
import MobileAuthWarningModal from '@/components/modals/MobileAuthWarningModal';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});


const SITE_URL = 'https://tanlov.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: 'tanlov.app',
  title: {
    default: 'tanlov.app - kerakli kurslarni oson toping',
    template: '%s - tanlov.app',
  },
  description: 'O\'quv kurslari, o\'qituvchilar, o\'quv markazlari va Unversitetlarni toping, solishtiring va tanlang.',
  keywords: ['kurslar', 'repetitorlar', 'o\'quv markazlari', 'Unversitetlar', 'ta\'lim', 'IT kurslar', 'ingliz tili', 'tanlov'],
  openGraph: {
    title: 'tanlov.app - kerakli kurslarni oson toping',
    description: "O\'quv kurslari, o\'qituvchilar, o\'quv markazlari, va Unversitetlarni toping, solishtiring va tanlang.",
    url: SITE_URL,
    siteName: 'tanlov.app',
    locale: 'uz_UZ',
    type: 'website',
  },
};

/**
 * Google saytni bitta brend (WebSite + Organization) sifatida tanishi uchun
 * structured data. Bu sitelinks (asosiy natija ostidagi ichki sahifalar)
 * chiqish ehtimolini oshiradi.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'tanlov.app',
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'tanlov.app',
      alternateName: 'Tanlov',
      inLanguage: 'uz',
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body
        className={`${poppins.className} flex min-h-screen flex-col overflow-x-hidden bg-white pt-24 text-gray-800`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* AuthProvider butun ilovani o'rab turadi */}
        <AuthProvider>
        <MobileAuthWarningModal />

          <Header />
          <main className="flex-grow">{children}</main>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1e293b',
                color: '#fff',
                border: '1px solid #334155',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
