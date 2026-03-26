export const formatContact = (platform: string, rawValue: string) => {
  if (!rawValue) return { value: '', link: '' };

  const cleanValue = rawValue.trim();
  let value = cleanValue;
  let link = cleanValue;

  // URL'dan username'ni xavfsiz ajratib oluvchi yordamchi funksiya
  const extractUsername = (urlStr: string, pathsToRemove: RegExp[] = []) => {
    try {
      const url = new URL(urlStr);
      let path = url.pathname;
      pathsToRemove.forEach(regex => {
        path = path.replace(regex, '');
      });
      // Boshidagi va oxiridagi sleshlarni tozalash
      return path.replace(/^\/+|\/+$/g, '');
    } catch {
      return urlStr; // Agar to'g'ri URL bo'lmasa, matnning o'zini qaytaradi
    }
  };

  const isUrl = cleanValue.startsWith('http://') || cleanValue.startsWith('https://');

  switch (platform.toLowerCase()) {
    case 'phone': {
      // Faqat raqamlar va '+' belgisini qoldiramiz
      const cleanPhone = cleanValue.replace(/[^\d+]/g, '');
      value = cleanValue;
      link = `tel:${cleanPhone}`;
      break;
    }
    case 'whatsapp': {
      // WhatsApp wa.me linki uchun '+' yoki bo'shliqlar umuman kerak emas
      const cleanPhone = cleanValue.replace(/[^\d]/g, '');
      value = cleanValue;
      link = `https://wa.me/${cleanPhone}`;
      break;
    }
    case 'telegram': {
      // URL bo'lsa ajratadi, bo'lmasa '@' belgisini tozalaydi
      const username = isUrl ? extractUsername(cleanValue) : cleanValue.replace(/^@/, '');
      value = `@${username}`;
      link = `https://t.me/${username}`;
      break;
    }
    case 'instagram': {
      const username = isUrl ? extractUsername(cleanValue) : cleanValue.replace(/^@/, '');
      value = username;
      link = `https://instagram.com/${username}`;
      break;
    }
    case 'facebook': {
      const username = isUrl ? extractUsername(cleanValue, [/^profile\.php\?id=/]) : cleanValue;
      value = username;
      link = `https://facebook.com/${username}`;
      break;
    }
    case 'linkedin': {
      const username = isUrl ? extractUsername(cleanValue, [/^\/in\//]) : cleanValue;
      value = username;
      link = `https://linkedin.com/in/${username}`;
      break;
    }
    case 'youtube': {
      const username = isUrl ? extractUsername(cleanValue, [/^\/(c\/|channel\/|user\/)?/]) : cleanValue;
      value = username;
      // YouTube'da handle'lar ko'pincha @ bilan boshlanadi
      const ytPath = username.startsWith('@') || username.startsWith('channel/') ? username : `@${username}`;
      link = `https://youtube.com/${ytPath}`;
      break;
    }
    case 'website':
    default: {
      // Ko'rinish uchun http:// va www qismini olib tashlaymiz
      value = isUrl ? cleanValue.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : cleanValue;
      // Havola albatta protokol bilan boshlanishi shart
      link = isUrl ? cleanValue : `https://${cleanValue}`;
      break;
    }
  }

  return { value, link };
};

export const formatDate = (dateString: string | null | undefined): string => {
  if (!dateString) return "Sana noma'lum";

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return "Sana noma'lum";

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Oy 0 dan boshlangani uchun 1 qo'shamiz
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
};

export const formatDateTime = (dateString: string | null | undefined): string => {
  if (!dateString) return "Vaqt noma'lum";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Vaqt noma'lum";

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  // Natija: "20.04.2026 14:30" yoki "20.04.2026, 14:30"
  return `${day}.${month}.${year}, ${hours}:${minutes}`;
};

export const formatPrice = (price: string | number | undefined | null): string => {
  if (price === null || price === undefined || price === '') {
    return '...';
  }

  const numPrice = typeof price === 'string' ? parseFloat(price) : price;

  if (isNaN(numPrice)) {
    return '...';
  }

  if (numPrice === 0) {
    return 'Bepul';
  }

  const formattedNumber = new Intl.NumberFormat('ru-RU').format(numPrice).replace(/\s/g, ' ');

  return `${formattedNumber} so'm`;
};

export const formatCompactNumber = (num: number): string => {
  if (!num) return '0';
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(num);
};

export const formatStatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
};
