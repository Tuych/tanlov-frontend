// app/courses/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  // title string emas, {default, template} ko'rinishida — aks holda root
  // layoutdagi "%s - tanlov.app" shabloni /courses/[id] sahifalariga o'tmaydi
  title: {
    default: 'Barcha kurslar',
    template: '%s - tanlov.app',
  },
  description: 'IT, til o\'rganish va boshqa yo\'nalishlardagi barcha kurslar ro\'yxati.',
  alternates: {
    canonical: '/courses',
  },
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}