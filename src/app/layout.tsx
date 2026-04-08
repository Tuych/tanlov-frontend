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


export const metadata: Metadata = {
  metadataBase: new URL('https://tanlov.app'),

  title: 'tanlov.app - o\'zingizga kerakli kurslarni toping',
  description: 'O\'zbekistondagi eng yaxshi o\'quv kurslari, o\'qituvchilar va o\'quv markazlarini toping, solishtiring va tanlang.',
  keywords: ['kurslar', 'repetitorlar', 'o\'quv markazlari', 'ta\'lim', 'IT kurslar', 'ingliz tili', 'tanlov'],
  openGraph: {
    title: 'tanlov.app - o\'zingizga kerakli kurslarni toping',
    description: "O\'zbekistondagi eng yaxshi o\'quv kurslari, o\'qituvchilar va o\'quv markazlarini toping, solishtiring va tanlang.",
    url: 'https://tanlov.app',
    siteName: 'tanlov.app',
    locale: 'uz_UZ',
    type: 'website',
  },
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
