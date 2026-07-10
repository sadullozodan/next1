import Link from "next/link";
import { getProductById, imageUrl } from "../../respons";

// Дар Next.js 16 params як Promise аст — бояд await кард
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(Number(id));

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Бозгашт ба рӯйхат
      </Link>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        {/* Расми асосӣ */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl(product.images[0]?.images ?? "")}
          alt={product.productName}
          className="w-full rounded-lg border object-cover"
        />

        {/* Маълумот */}
        <div>
          <h1 className="text-2xl font-bold">{product.productName}</h1>
          <p className="mt-1 text-gray-500">{product.brand}</p>

          <p className="mt-4 text-3xl font-semibold">
            {product.price} сомонӣ
          </p>

          <dl className="mt-6 space-y-2 text-sm">
            <Row label="Ранг" value={product.color} />
            <Row label="Код" value={product.code} />
            <Row label="Вазн" value={product.weight} />
            <Row label="Андоза" value={product.size} />
            <Row label="Дар анбор" value={String(product.quantity)} />
          </dl>

          {product.description && (
            <p className="mt-6 text-gray-700">{product.description}</p>
          )}
        </div>
      </div>
    </main>
  );
}

// Компоненти хурд барои як сатри маълумот
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b py-1">
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
