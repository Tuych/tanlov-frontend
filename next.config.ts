/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // 1. Cloudflare R2 manzili (Production va Local uchun)
      {
        protocol: 'https',
        hostname: 'pub-9427a261347a48ed8aa0af377a510d59.r2.dev', // FAQAT domen nomi yoziladi (https:// olib tashlandi)
        port: '',
        pathname: '/**', // R2 dagi barcha rasmlarga ruxsat
      },
      // 2. Local backend manzili (Hozir kompyuterda ishlatish uchun)
      {
        protocol: 'http',
        hostname: '127.0.0.1', // FAQAT IP manzil yoziladi (http:// va /api olib tashlandi)
        port: '8000', // Port alohida shu yerda yoziladi
        pathname: '/**', // Backenddagi barcha rasmlarga ruxsat
      },
      // 3. Kelajakdagi Production backend manzili (Serverga chiqqanda)
      {
        protocol: 'https',
        hostname: 'api.tanlov.app', // Sotib olingan domen
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
