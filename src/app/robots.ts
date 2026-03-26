import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  // Saytingizning asosiy domenini .env dan olamiz (qattiq yozib qo'ymaslik uchun)
  const SITE_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || 'https://tanlov.app';

  return {
    rules: {
      // '*' barcha botlar (Googlebot, YandexBot, Bingbot va h.k.) uchun bildiradi
      userAgent: '*',

      // Barcha ommaviy sahifalarni o'qishga ruxsat beramiz
      allow: '/',

      // Xavfsizlik va "Crawl Budget" ni tejash uchun botlar kirmasligi kerak bo'lgan joylar
      disallow: [
        '/dashboard/', // Foydalanuvchilarning shaxsiy kabinetlari sirligicha qolishi kerak
        '/login',      // Avtorizatsiya sahifalarini indekslashdan foyda yo'q
        '/register',
        '/api/',       // Backend yoki Local API yo'llariga botlar kirmasligi kerak
        '/_next/',     // Next.js tizim fayllari (keraksiz indeksatsiyani oldini oladi)
      ],
    },

    // Eng muhimi: Botlarga dinamik sitemap qayerdaligini ko'rsatib qo'yamiz
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}