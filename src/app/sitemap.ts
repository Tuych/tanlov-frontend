import { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || 'https://tanlov.app';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/courses',
    '/search',
    '/contact',
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  try {
    // Endi og'ir Feed API emas, o'zimizning yengil SEO API ga yuzlanamiz
    const response = await fetch(`${API_URL}/common/sitemap-urls/`, {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      console.error(`Sitemap API xatosi: ${response.status}`);
      return staticRoutes;
    }

    // Bu yerdan endi paginatsiya {results: []} emas, to'g'ridan-to'g'ri massiv keladi
    const coursesList = await response.json();

    // Barcha kurslarni aylanib chiqamiz (yuzlab yoki minglab bo'lsa ham tez ishlaydi)
    const courseRoutes: MetadataRoute.Sitemap = coursesList.map((course: { slug: string, updated_at: string }) => ({
      url: `${SITE_URL}/courses/${course.slug}`,
      lastModified: course.updated_at ? new Date(course.updated_at) : new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    }));

    return [...staticRoutes, ...courseRoutes];

  } catch (error) {
    console.error('Sitemap generatsiyasida xatolik:', error);
    return staticRoutes;
  }
}