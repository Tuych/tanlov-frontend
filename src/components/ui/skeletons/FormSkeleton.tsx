export default function FormSkeleton({ fieldCount = 5 }: { fieldCount?: number }) {
  return (
    <div className="animate-pulse space-y-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* Sarlavha o'rni */}
      <div className="mb-6 h-7 w-1/3 rounded bg-gray-200" />

      {/* Inputlar */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {Array.from({ length: fieldCount }).map((_, i) => (
          <div key={i} className={i === 0 || i === fieldCount - 1 ? 'md:col-span-2' : ''}>
            {/* Label o'rni */}
            <div className="mb-2 h-4 w-1/4 rounded bg-gray-200" />
            {/* Input o'rni */}
            <div className="h-12 w-full rounded-xl border border-gray-50 bg-gray-100" />
          </div>
        ))}
      </div>

      {/* Tugma o'rni */}
      <div className="flex justify-end pt-4">
        <div className="h-12 w-32 rounded-xl bg-gray-200" />
      </div>
    </div>
  );
}
