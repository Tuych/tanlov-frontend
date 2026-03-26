// 1. O'ZGARISH: "next" emas, "tailwindcss" bo'lishi shart!
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    // 2. O'ZGARISH: Bitta-bitta yozmasdan, butun src/ papkasini ko'rsatamiz.
    // Endi src/ ichidagi qaysi papkada klass yozsangiz ham 100% ishlaydi!
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        // Maxsus ranglar uchun joy
      },
    },
  },
  plugins: [],
};

export default config;
