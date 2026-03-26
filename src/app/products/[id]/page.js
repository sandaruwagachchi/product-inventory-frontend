import { api } from "@/lib/api";
import Link from "next/link";
import { ArrowLeft, Boxes, DollarSign, Tag } from "lucide-react";

async function getProduct(id) {
    const res = await api.get(`/products/${id}`);
    return res.data;
}

export default async function ProductDetail({ params }) {
    const { id } = await params;
    const product = await getProduct(id);

    return (
        <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <Link
                href="/"
                className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
                <ArrowLeft size={16} />
                Back to catalogue
            </Link>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h1 className="mb-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{product.name}</h1>
                <p className="mb-8 text-slate-600">{product.description || "No description provided for this product."}</p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 p-4">
                        <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                            <DollarSign size={16} className="text-emerald-600" />
                            Price
                        </p>
                        <p className="text-lg font-semibold text-slate-900">${Number(product.price || 0).toFixed(2)}</p>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-4">
                        <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                            <Boxes size={16} className="text-blue-600" />
                            Stock Quantity
                        </p>
                        <p className="text-lg font-semibold text-slate-900">{product.stockQuantity}</p>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-4">
                        <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                            <Tag size={16} className="text-violet-600" />
                            Category ID
                        </p>
                        <p className="text-lg font-semibold text-slate-900">{product.categoryId ?? "N/A"}</p>
                    </div>
                </div>
            </article>
        </main>
    );
}