import { SkeletonCard } from "@/components/Skeleton";

export default function Loading() {
    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-6">
                <div className="mb-3 h-8 w-64 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-80 animate-pulse rounded bg-slate-200" />
            </div>

            <div className="mb-5 h-11 w-full animate-pulse rounded-xl bg-slate-200" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        </main>
    );
}