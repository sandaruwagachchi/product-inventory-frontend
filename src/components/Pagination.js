"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, totalPages, onPage }) {
    if (!totalPages || totalPages <= 1) {
        return null;
    }

    const currentPage = page + 1;

    return (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <button
                onClick={() => onPage(page - 1)}
                disabled={page === 0}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <ChevronLeft size={16} />
                Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
                const isActive = i === page;

                return (
                    <button
                        key={i}
                        onClick={() => onPage(i)}
                        className={`min-w-9 rounded-md border px-3 py-2 text-sm transition ${isActive
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                        aria-current={isActive ? "page" : undefined}
                    >
                        {i + 1}
                    </button>
                );
            })}

            <button
                onClick={() => onPage(page + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
                <ChevronRight size={16} />
            </button>
        </div>
    );
}