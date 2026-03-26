export function SkeletonCard() {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-4 h-5 w-2/3 animate-pulse rounded bg-slate-200" />
            <div className="mb-2 h-4 w-full animate-pulse rounded bg-slate-200" />
            <div className="mb-4 h-4 w-4/5 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
        </div>
    );
}

export function SkeletonDetail() {
    return (
        <div className="mx-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 h-8 w-1/2 animate-pulse rounded bg-slate-200" />
            <div className="mb-3 h-4 w-full animate-pulse rounded bg-slate-200" />
            <div className="mb-6 h-4 w-5/6 animate-pulse rounded bg-slate-200" />
            <div className="mb-3 h-5 w-1/3 animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-1/4 animate-pulse rounded bg-slate-200" />
        </div>
    );
}