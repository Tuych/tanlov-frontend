export default function ListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="w-full space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex w-full animate-pulse items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5"
        >
          {/* Rasm yoki Ikonka o'rni */}
          <div className="h-12 w-12 flex-shrink-0 rounded-full bg-gray-200" />

          <div className="flex-1 space-y-2">
            {/* Sarlavha o'rni */}
            <div className="h-5 w-1/3 rounded bg-gray-200" />
            {/* Matn o'rni */}
            <div className="h-4 w-2/3 rounded bg-gray-100" />
          </div>

          {/* Status o'rni (o'ng tomonda) */}
          <div className="hidden h-8 w-24 rounded-lg bg-gray-100 sm:block" />
        </div>
      ))}
    </div>
  );
}
