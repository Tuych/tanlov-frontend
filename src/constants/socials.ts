// src/constants/socials.ts

export const SOCIAL_CONFIG = {
  phone: {
    label: 'Telefon raqam',
    placeholder: '+998 90 123 45 67',
  },

  telegram: {
    label: 'Telegram',
    placeholder: '@username',
  },
  instagram: {
    label: 'Instagram',
    placeholder: 'username',
  },
  linkedin: {
    label: 'LinkedIn',
    placeholder: 'profil-link',
  },
  facebook: {
    label: 'Facebook',
    placeholder: 'profil-link',
  },
  whatsapp: {
    label: 'WhatsApp',
    placeholder: '+998 90 123 45 67 yoki xalqaro raqam',
  },
  website: {
    label: 'Web sayt',
    placeholder: 'https://mysite.uz',
  },
  youtube: {
      label: 'YouTube',
      placeholder: '@kanal yoki youtube.com/@kanal' },
} as const;

export type SocialMediaType = keyof typeof SOCIAL_CONFIG;
