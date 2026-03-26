"use client";

import { useMemo, useState } from "react";
import { AlertCircle, PackageSearch } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";
import { SkeletonCard } from "@/components/Skeleton";
import { api } from "@/lib/api";

export default function ProductCatalogue({ initialData, initialPage = 0, pageSize = 9 }) {
    const [data, setData] = useState(initialData);
    const [page, setPage] = useState(initialPage);
    const [query, setQuery] = useState("");
    const [isLoadingPage, setIsLoadingPage] = useState(false);
    const [error, setError] = useState("");

    const filteredProducts = useMemo(() => {
        const search = query.trim().toLowerCase();

        if (!search) {
            return data.content;
        }

        return data.content.filter((product) => {
            const name = String(product.name || "").toLowerCase();
            const description = String(product.description || "").toLowerCase();
            return name.includes(search) || description.includes(search);
        });
    }, [data.content, query]);

    const fetchPage = async (nextPage) => {
        if (nextPage < 0 || nextPage >= data.totalPages || nextPage === page) {
            return;
        }

        setError("");
        setIsLoadingPage(true);

        try {
            const response = await api.get("/products", {
                params: {
                    page: nextPage,
                    size: pageSize,
                    sortBy: "name",
                    sortDir: "asc",
                },
            });

            setData(response.data);
            setPage(nextPage);
        } catch {
            setError("Failed to load products. Please try again.");
        } finally {
            setIsLoadingPage(false);
        }
    };

    return (
        <section>
            <div className="mb-6 flex flex-col gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Product Catalogue</h1>
                <p className="text-sm text-slate-600 sm:text-base">Browse inventory items and open any product to view full details.</p>
            </div>

            <SearchBar onSearch={setQuery} />

            {error && (
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                    <AlertCircle size={16} />
                    {error}
                </div>
            )}

            {isLoadingPage ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : filteredProducts.length === 0 ? (
                <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center">
                    <PackageSearch size={28} className="mb-2 text-slate-400" />
                    <p className="text-sm font-medium text-slate-700">No products match your search.</p>
                    <p className="text-xs text-slate-500">Try another keyword or clear the search input.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}

            <Pagination page={page} totalPages={data.totalPages} onPage={fetchPage} />
        </section>
    );
}
