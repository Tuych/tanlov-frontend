// app/about/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loyiha haqida - tanlov.app',
  description: 'tanlov.app platformasi nima uchun yaratilgan, qanday muammolarni hal qiladi va ta\'lim sifatini oshirishda bizning maqsadlarimiz nima ekanligi bilan tanishing.',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}