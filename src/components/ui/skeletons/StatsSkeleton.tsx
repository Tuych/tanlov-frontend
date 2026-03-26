import React from 'react';

export default function StatsSkeleton() {
  return (
    <div className="grid animate-pulse grid-cols-1 gap-6 text-center sm:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="flex flex-col items-center justify-center p-4">
          <div className="mb-3 h-10 w-24 rounded-lg bg-indigo-100"></div>
          <div className="h-5 w-40 rounded-md bg-gray-100"></div>
        </div>
      ))}
    </div>
  );
}
