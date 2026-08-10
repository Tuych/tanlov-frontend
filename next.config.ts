/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Rasmlar R2 ga yuklanayotganda allaqachon WebP + <=200KB qilib siqiladi
    // (apps/common/utils.py -> compress_image), va R2 Cloudflare CDN orqali beriladi.
    // Shuning uchun Vercel Image Optimizer ortiqcha to'siq: mobil internetda
    // /_next/image so'rovlari timeout bo'lib, rasm 3-4 marta yangilangach chiqardi.
    // unoptimized: true -> rasmlar to'g'ridan media.tanlov.app (Cloudflare edge) dan keladi.
    unoptimized: true,
    // Optimizatsiya kelajakda qayta yoqilsa ham, edge kesh 1 yil saqlansin.
    minimumCacheTTL: 31536000,
    remotePatterns: [
      // 1. Production Cloudflare R2 manzili (tanlov-prod)
      {
        protocol: 'https',
        hostname: 'media.tanlov.app',
        port: '',
        pathname: '/**',
      },
      // 2. Local Cloudflare R2 manzili (tanlov-dev bucketidagi test rasmlar uchun)
      {
        protocol: 'https',
        hostname: 'pub-9427a261347a48ed8aa0af377a510d59.r2.dev',
        port: '',
        pathname: '/**',
      },
      // 3. Production backend manzili (Django'ning o'zidan to'g'ridan-to'g'ri keladigan default rasmlar uchun)
      {
        protocol: 'https',
        hostname: 'api.tanlov.app',
        port: '',
        pathname: '/**',
      },
      // 4. Local backend manzili (Kompyuterda local ishlayotganda Django'dan keladigan rasmlar uchun)
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '8000',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;