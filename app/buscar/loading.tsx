import Header from "@/components/Header";
import SkeletonCard from "@/components/SkeletonCard";

export default function LoadingBuscar() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="skeleton mb-6 h-16 w-full rounded-xl2" />
        <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
          <div className="space-y-4">
            <div className="skeleton h-5 w-64" />
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
          <div className="skeleton hidden h-[600px] rounded-xl2 lg:block" />
        </div>
      </main>
    </>
  );
}
