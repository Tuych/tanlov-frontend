// app/courses/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Barcha kurslar - tanlov.app',
  description: 'IT, til o\'rganish va boshqa yo\'nalishlardagi barcha kurslar ro\'yxati.',
};

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}