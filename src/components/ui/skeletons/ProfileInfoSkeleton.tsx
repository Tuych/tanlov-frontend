export default function ProfileInfoSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* 1. Header qismi (Avatar + Ism) */}
      <div className="mb-8 flex flex-col items-start gap-6 sm:flex-row">
        {/* Avatar */}
        <div className="h-24 w-24 flex-shrink-0 rounded-full bg-gray-200 sm:h-28 sm:w-28" />

        <div className="w-full flex-1 space-y-3 pt-2">
          {/* Ism */}
          <div className="h-8 w-3/4 rounded-lg bg-gray-200 sm:w-1/2" />
          {/* Mutaxassislik */}
          <div className="h-5 w-1/3 rounded-lg bg-gray-100" />

          {/* Badge'lar (Tajriba, Email) */}
          <div className="mt-2 flex gap-2">
            <div className="h-8 w-24 rounded-lg bg-gray-100" />
            <div className="h-8 w-32 rounded-lg bg-gray-100" />
          </div>
        </div>
      </div>

      {/* 2. Bio qismi */}
      <div className="mb-8 border-b pb-8">
        <div className="mb-4 h-4 w-1/4 rounded bg-gray-200" /> {/* Sarlavha */}
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-gray-100" />
          <div className="h-4 w-full rounded bg-gray-100" />
          <div className="h-4 w-2/3 rounded bg-gray-100" />
        </div>
      </div>

      {/* 3. Kontaktlar va Hujjatlar */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="h-32 rounded-xl bg-gray-100" />
        <div className="h-32 rounded-xl bg-gray-100" />
      </div>
    </div>
  );
}
