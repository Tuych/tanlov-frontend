// app/courses/[id]/layout.tsx
import type { Metadata } from 'next';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

interface CourseSeoData {
  slug: string;
  title: string;
  description: string;
  image: string | null;
}

/**
 * Google har bir kursni o'z nomi va tavsifi bilan indekslashi uchun
 * dinamik metadata. Fetch 1 soatga keshlanadi (revalidate) — serverga
 * ortiqcha yuk tushirmaydi. Bu GET so'rov view_count ga ta'sir qilmaydi:
 * ko'rishlar faqat brauzerdagi POST /courses/{id}/view/ orqali hisoblanadi.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id: slug } = await params;

  const fallback: Metadata = { title: 'Kurs haqida' };

  try {
    const response = await fetch(`${API_URL}/courses/${slug}/`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return fallback;
    }

    const course: CourseSeoData = await response.json();

    // Google snippet uchun tavsifni ~160 belgiga qisqartiramiz
    // (qator tashlashlarni bitta probelga almashtirib)
    const description = (course.description || '').replace(/\s+/g, ' ').trim().slice(0, 160);

    return {
      title: course.title,
      description:
        description ||
        "Kurs haqida to'liq ma'lumot: narxi, o'qituvchilari va bog'lanish usullari — tanlov.app'da.",
      alternates: {
        canonical: `/courses/${course.slug}`,
      },
      openGraph: {
        title: course.title,
        description,
        url: `/courses/${course.slug}`,
        siteName: 'tanlov.app',
        locale: 'uz_UZ',
        type: 'website',
        ...(course.image ? { images: [course.image] } : {}),
      },
    };
  } catch (error) {
    console.error(`Kurs metadata olishda xatolik (slug: ${slug}):`, error);
    return fallback;
  }
}

export default function CourseDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
