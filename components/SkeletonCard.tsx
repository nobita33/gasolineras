export default function SkeletonCard() {
  return (
    <div className="rounded-xl2 bg-white p-5 shadow-soft ring-1 ring-gray-100">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="skeleton h-4 w-28" />
          <div className="skeleton h-6 w-40" />
          <div className="skeleton h-3 w-56" />
          <div className="skeleton h-3 w-32" />
        </div>
        <div className="space-y-3 text-right">
          <div className="skeleton ml-auto h-8 w-24" />
          <div className="skeleton ml-auto h-3 w-20" />
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        <div className="skeleton h-10 w-32 rounded-xl" />
        <div className="skeleton h-10 w-32 rounded-xl" />
      </div>
    </div>
  );
}
