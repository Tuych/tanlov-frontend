import Link from 'next/link';

export default function Footer() {
  return (
    // ESKI DIZAYN: bg-gray-800 text-white py-12
    <footer className="bg-#F4F5F7 mt-auto border-t py-6 text-gray-800">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p>
          Savol va Takliflar uchun{' '}
          <a
            href="https://t.me/SizningTelegramingiz" // Telegram linkingizni qo'ying
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center rounded-lg bg-blue-500/40 px-3 py-1 text-sm transition hover:bg-blue-500/60"
          >
            Telegram →
          </a>
        </p>
      </div>
    </footer>
  );
}
