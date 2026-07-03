import type { Metadata } from 'next';
import ContactCards from './components/ContactCards';

export const metadata: Metadata = {
  title: "Aloqa",
  description: "Sayt ishlashida muammo aniqlagan bo'lsangiz yoki takliflaringiz bo'lsa, biz bilan bog'laning.",
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="relative text-gray-900">
      <div className="container mx-auto  max-w-3xl px-4 py-4 sm:px-6">

        {/* Sarlavha va matn qismi */}
        <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-bold text-xl" >Aloqa malumotlari</h1>
        </div>

        {/* Client qismidagi interaktiv kartochkalar */}
        <ContactCards />

        <div className="mx-auto max-w-3xl text-center pt-5">
          <p className=" text-sm text-gray-800 md:text-lg">
            Sayt ishlashida muammo aniqlagan bo'lsangiz yoki bizga biron bir yangi taklifingiz bo'lsa, yuqoridagi
            kontaktlar orqali biz bilan bog'laning.
          </p>
        </div>

      </div>
    </div>
  );
}