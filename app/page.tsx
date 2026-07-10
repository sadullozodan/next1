import Link from "next/link";
import { getProducts, imageUrl } from "./respons";

// Дар Next.js 16 searchParams як Promise аст — бояд await кард
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const { products, totalPage } = await getProducts(currentPage, 12);

  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Маҳсулот</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="rounded-lg border p-3 transition hover:shadow-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl(product.image)} 
              alt={product.productName}
              className="h-40 w-full rounded object-cover"
            />
            <h2 className="mt-2 font-medium">{product.productName}</h2>
            <p className="text-sm text-gray-500">{product.color}</p>
            <p className="font-semibold">{product.price} сомонӣ</p>
          </Link>
        ))}
      </div>

      {/* Саҳифабандӣ */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <PageLink
          page={currentPage - 1}
          disabled={currentPage <= 1}
          label="← Қаблӣ"
        />

        <span className="text-sm text-gray-600">
          Саҳифаи {currentPage} аз {totalPage}
        </span>

        <PageLink
          page={currentPage + 1}
          disabled={currentPage >= totalPage}
          label="Оянда →"
        />
      </div>
    </main>
  );
}

// Тугмаи гузариш ба саҳифа (ғайрифаъол мешавад агар охир/аввал бошад)
function PageLink({
  page,
  disabled,
  label,
}: {
  page: number;
  disabled: boolean;
  label: string;
}) {
  if (disabled) {
    return (
      <span className="cursor-not-allowed rounded border px-4 py-2 text-gray-300">
        {label}
      </span>
    );
  }

  return (
    <Link
      href={`/?page=${page}`}
      className="rounded border px-4 py-2 hover:bg-gray-100"
    >
      {label}
    </Link>
  );
}
