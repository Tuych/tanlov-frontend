// app/opengraph-image.tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

// Rasmning texnik parametrlari
export const alt = 'tanlov.app - O\'zbekistondagi eng yaxshi ta\'lim platformasi';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#ffffff', // Sof oq fon
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Logo qismi: Asosiy komponentingizdagi dizayn asosida */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            marginBottom: '32px',
          }}
        >
          <span
            style={{
              fontSize: '110px',
              fontWeight: 800,
              color: '#0f172a', // text-slate-900
              letterSpacing: '-0.04em',
            }}
          >
            tanlov
          </span>
          <span
            style={{
              fontSize: '58px',
              fontWeight: 700,
              color: '#fb923c', // text-orange-400
              marginLeft: '8px',
              transform: 'translateY(-15px)',
            }}
          >
            .app
          </span>
        </div>

        {/* Platformaning qisqacha tavsifi: To'qroq qora rangda */}
        <div
          style={{
            fontSize: '42px',
            color: '#111827', // gray-900 (To'qroq qora)
            fontWeight: 600,
            textAlign: 'center',
            maxWidth: '960px',
            lineHeight: 1.3,
            display: 'flex',
          }}
        >
          O'zbekistondagi eng yaxshi kurs, o'qituvchi va markazlarni toping
        </div>

        {/* Pastki qismdagi domen yozuvi: blue-600 va chiroyli badge dizayni */}
        <div
          style={{
            position: 'absolute',
            bottom: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#2563eb', // blue-600
            fontSize: '26px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            padding: '12px 32px',
          }}
        >
          https://tanlov.app
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}