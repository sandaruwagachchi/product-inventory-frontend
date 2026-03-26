import Link from "next/link";
import { Boxes, DollarSign, Layers } from "lucide-react";

export default function ProductCard({ product }) {
    return (
        <Link href={`/products/${product.id}`}>
            <article className="group h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="mb-3 flex items-start justify-between gap-3">
                    <h2 className="line-clamp-1 text-base font-semibold text-slate-900 group-hover:text-blue-700 sm:text-lg">
                        {product.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        <Boxes size={14} />
                        {product.stockQuantity}
                    </span>
                </div>

                <p className="mb-4 line-clamp-2 text-sm text-slate-600">{product.description || "No description available."}</p>

                <div className="space-y-2 text-sm text-slate-700">
                    <p className="flex items-center gap-2 font-medium text-slate-900">
                        <DollarSign size={16} className="text-emerald-600" />
                        ${Number(product.price || 0).toFixed(2)}
                    </p>
                    <p className="flex items-center gap-2">
                        <Layers size={16} className="text-blue-600" />
                        Category : {product.categoryName ?? "N/A"}
                    </p>
                </div>
            </article>
        </Link>
    );
}
