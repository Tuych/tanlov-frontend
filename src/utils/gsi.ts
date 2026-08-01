// Google Identity Services (GIS) skriptini bir marta, xavfsiz yuklaydi.
// Paketga bog'liqlik yo'q — bu React 19 / Next 16 bilan peer-dep muammosidan xoli.

// hl=uz — tugma va One Tap matnini o'zbekchada majburlaydi (brauzer/Google
// tilidan qat'i nazar). Bu `renderButton` locale'idan ishonchliroq usul.
const GSI_SRC = 'https://accounts.google.com/gsi/client?hl=uz';

let gsiPromise: Promise<void> | null = null;

export function loadGoogleIdentity(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('GSI faqat brauzerda yuklanadi.'));
  }

  // Allaqachon yuklangan bo'lsa — darhol tayyor.
  if (window.google?.accounts?.id) {
    return Promise.resolve();
  }

  // Yuklanish jarayoni ketayotgan bo'lsa — o'sha promise'ni qaytaramiz (dedup).
  if (gsiPromise) {
    return gsiPromise;
  }

  gsiPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GSI_SRC}"]`);

    const onReady = () => {
      if (window.google?.accounts?.id) {
        resolve();
      } else {
        gsiPromise = null;
        reject(new Error('GSI yuklandi, lekin API topilmadi.'));
      }
    };

    if (existing) {
      existing.addEventListener('load', onReady, { once: true });
      existing.addEventListener(
        'error',
        () => {
          gsiPromise = null;
          reject(new Error('GSI skriptini yuklab bo\'lmadi.'));
        },
        { once: true }
      );
      // Skript teg bor, lekin allaqachon yuklanib bo'lgan bo'lishi ham mumkin.
      if (window.google?.accounts?.id) onReady();
      return;
    }

    const script = document.createElement('script');
    script.src = GSI_SRC;
    script.async = true;
    script.defer = true;
    script.onload = onReady;
    script.onerror = () => {
      gsiPromise = null;
      reject(new Error('GSI skriptini yuklab bo\'lmadi.'));
    };
    document.head.appendChild(script);
  });

  return gsiPromise;
}
