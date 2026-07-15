// src/utils/validators.ts
const REGEX = {
  htmlTags: /<[^>]*>/g,
};

export const validators = {
  required: (value: any) => !!value && String(value).trim().length > 0,

  email: (value: string) => {
    if (!value) return false;
    // Eng sodda email regex: bo'shliq bo'lmasligi, @ va . belgisi bo'lishi kerak
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  },

  hasHtml: (value: string) => {
    if (!value) return false;
    return REGEX.htmlTags.test(value);
  },

  maxLength: (value: string, max: number) => {
    if (!value) return true;
    return String(value).trim().length <= max;
  },

  phone: (value: string) => {
    if (!value) return true;

    const cleaned = value.replace(/[^\d+]/g, '');

    return /^(?:\+?998)?\d{9}$/.test(cleaned);
  },

  whatsapp: (value: string) => {
    if (!value) return true;

    const cleaned = value.replace(/[^\d+]/g, '');

    return /^\+?\d{7,15}$/.test(cleaned);
  },

  telegram: (value: string) => {
    if (!value) return true;

    // Backend (ContactNormalizer.normalize_telegram) bilan bir xil tozalash:
    // sxema, www, t.me domenini, chetki slash va boshidagi @ ni olib tashlaymiz.
    // '+' belgisiga tegmaymiz - u yopiq kanal havolasining qismi.
    const cleanVal = value
      .trim()
      .replace(/^(https?:\/\/)?(www\.)?(t\.me\/|telegram\.me\/)?/i, '')
      .replace(/^\/+|\/+$/g, '')
      .replace(/^@/, '');

    // Yopiq kanal taklif havolasi: t.me/+HASH yoki t.me/joinchat/HASH
    // (Backend: ContactValidator.telegram bilan bir xil qoida)
    if (/^(\+|joinchat\/)[A-Za-z0-9_-]{5,64}$/.test(cleanVal)) return true;

    // Public username: 5-32 belgi, faqat harf/raqam/pastki chiziq
    return /^[A-Za-z0-9_]{5,32}$/.test(cleanVal);
  },

  instagram: (value: string) => {
    if (!value) return true;

    const cleanVal = value
      .replace(/(https?:\/\/)?(www\.)?(instagram\.com\/)/, '')
      .replace('@', '')
      .replace(/\s/g, '');

    return cleanVal.length >= 1 && cleanVal.length <= 30;
  },

  facebook: (value: string) => {
    if (!value) return true;

    const cleanVal = value
      .replace(/(https?:\/\/)?(www\.)?(facebook\.com\/|fb\.com\/)/, '')
      .replace('@', '')
      .replace(/\s/g, '');

    if (cleanVal.includes('_')) return false;

    return cleanVal.length >= 5;
  },

  linkedin: (value: string) => {
    if (!value) return true;
    return value.trim().length > 0;
  },

  website: (value: string) => {
    if (!value) return true;
    const lower = value.toLowerCase();

    if (lower.includes('javascript:') || lower.includes('data:')) return false;

    return value.includes('.');
  },

  isValidImage: (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      return "Frontend Tekshiruvi: Notug'ri Format.Faqat .jpg, .jpeg , .png yoki .webp formatidagi rasmlar qabul qilinadi.";
    }
    if (file.size > maxSize) {
      return 'Frontend Tekshiruvi: Rasm hajmi 5MB dan oshmasligi kerak.Kichikroq rasm tanlang';
    }
    return null; // Xatolik yo'q
  },

  isValidVideo: (file: File) => {
    const validTypes = ['video/mp4', 'video/quicktime', 'video/x-msvideo'];
    const maxSize = 150 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      return 'Frontend Tekshiruvi:Faqat .mp4, .mov yoki .avi video formatlari qabul qilinadi.';
    }
    if (file.size > maxSize) {
      return 'Frontend Tekshiruvi:Video hajmi 150MB dan oshmasligi kerak.';
    }
    return null;
  },

  isValidDocument: (file: File) => {
    const validTypes = [
      'application/pdf',
      'application/msword', // .doc
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
    ];

    const validExtensions = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'webp'];

    const maxSize = 10 * 1024 * 1024; // 10MB

    const fileExtension = file.name.split('.').pop()?.toLowerCase();

    if (!validTypes.includes(file.type)) {
      if (!fileExtension || !validExtensions.includes(fileExtension)) {
        return "Frontend tekshiruvi:Noto'g'ri format. Faqat PDF, DOC, DOCX, JPG, PNG yoki WEBP formatidagi hujjatlar qabul qilinadi.";
      }
    }

    if (file.size > maxSize) {
      return 'Frontend tekshiruvi:Fayl hajmi 10MB dan oshmasligi kerak. Kichikroq fayl tanlang.';
    }

    return null; // Xatolik yo'q
  },
};
