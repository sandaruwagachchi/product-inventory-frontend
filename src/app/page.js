import ProductCatalogue from "@/components/ProductCatalogue";
import { api } from "@/lib/api";

async function getProducts(page = 0, size = 9) {
  const res = await api.get("/products", {
    params: {
      page,
      size,
      sortBy: "name",
      sortDir: "asc",
    },
  });

  return res.data;
}

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page ?? 0);
  const size = Number(params?.size ?? 9);
  const data = await getProducts(page, size);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ProductCatalogue initialData={data} initialPage={page} pageSize={size} />
    </main>
  );
}