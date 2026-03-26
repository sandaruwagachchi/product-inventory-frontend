"use client";

import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function Error({ reset }) {
    return (
        <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center justify-center px-4 py-10">
            <div className="w-full rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center sm:p-8">
                <AlertTriangle className="mx-auto mb-3 text-rose-600" size={28} />
                <h2 className="mb-2 text-xl font-semibold text-rose-900">Unable to load product details</h2>
                <p className="mb-5 text-sm text-rose-800">Please retry or return to the catalogue.</p>
                <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-700"
                >
                    <RefreshCcw size={16} />
                    Retry
                </button>
            </div>
        </main>
    );
}
