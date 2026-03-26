"use client";
import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");
    const debounced = useDebounce(query, 500);

    useEffect(() => {
        onSearch(debounced);
    }, [debounced, onSearch]);

    return (
        <label className="relative mb-5 block">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none ring-blue-500 transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2"
                placeholder="Search products by name or description..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </label>
    );
}