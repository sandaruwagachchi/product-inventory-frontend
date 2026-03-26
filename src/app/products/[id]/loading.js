import { SkeletonDetail } from "@/components/Skeleton";

export default function Loading() {
    return (
        <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-5 h-5 w-36 animate-pulse rounded bg-slate-200" />
            <SkeletonDetail />
        </main>
    );
}
