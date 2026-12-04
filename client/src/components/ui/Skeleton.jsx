/**
 * Skeleton placeholder menggunakan warna #E8DFC8 (bg-cream-dark) sesuai DESIGN §9.
 */
export function Skeleton({ className = 'h-6 w-full' }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-cream-dark rounded-md animate-pulse ${className}`}
    />
  );
}

export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="bg-white border border-cream-dark rounded-lg shadow-card p-5 flex flex-col gap-3"
    >
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-5 w-1/2" />
    </div>
  );
}

export default Skeleton;
