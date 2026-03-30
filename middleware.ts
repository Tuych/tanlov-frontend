import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify, decodeJwt } from 'jose';

// 1. Marshrutlarni boshqaruvchi yagona va to'g'ri config
export const config = {
  matcher: [
    /*
     * Quyidagi yo'llardan tashqari barcha sahifalarda ishlaydi:
     * - api (API routelar)
     * - _next/static (Statik fayllar)
     * - _next/image (Rasm optimizatsiyasi)
     * - favicon.ico (Sayt ikonkasi)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value;
  const refreshToken = request.cookies.get('refresh_token')?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/verify');
  const isDashboardPage = pathname.startsWith('/dashboard');

  // 1. Agar Token va Refresh Token yo'q bo'lsa va u himoyalangan (/dashboard) sahifaga kirmoqchi bo'lsa
  if (!token && !refreshToken && isDashboardPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 2. Agar Token yoki Refresh Token mavjud bo'lsa
  if (token || refreshToken) {
    try {
      const secretString = process.env.JWT_SECRET_KEY || 'django-insecure-key';
      const SECRET_KEY = new TextEncoder().encode(secretString);

      let role = '';

      if (token) {
        try {
          const { payload } = await jwtVerify(token, SECRET_KEY);
          role = payload?.role ? String(payload.role).toLowerCase() : '';
        } catch (error: any) {
          if (error.code === 'ERR_JWT_EXPIRED' && refreshToken) {
            const payload = decodeJwt(token);
            role = payload?.role ? String(payload.role).toLowerCase() : '';
          } else {
            throw error;
          }
        }
      }

      if (isAuthPage && role) {
        return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
      }

      if (isDashboardPage && role) {
        if (role === 'admin' && !pathname.startsWith('/dashboard/admin')) {
          return NextResponse.redirect(new URL('/dashboard/admin', request.url));
        }
        else if (role === 'student' && !pathname.startsWith('/dashboard/student')) {
          return NextResponse.redirect(new URL('/dashboard/student', request.url));
        }
        else if (role === 'center' && !pathname.startsWith('/dashboard/center')) {
          return NextResponse.redirect(new URL('/dashboard/center', request.url));
        }
        else if (role === 'teacher' && !pathname.startsWith('/dashboard/teacher')) {
          return NextResponse.redirect(new URL('/dashboard/teacher', request.url));
        }
      }

      return NextResponse.next();

    } catch (error) {
      console.error('Middleware Token tasdiqlanmadi:', error);

      const response = NextResponse.redirect(new URL('/login', request.url));
      // Cookie'larni aniq domen bilan o'chirish (o'rniga bo'sh qiymat va maxAge: 0 beramiz)
      response.cookies.set('access_token', '', { maxAge: 0, domain: '.tanlov.app' });
      response.cookies.set('refresh_token', '', { maxAge: 0, domain: '.tanlov.app' });
      return response;
    }
  }

  // 3. Agar token yo'q bo'lsa va u ochiq sahifalarda yursa (masalan, home, about, courses)
  return NextResponse.next();
}