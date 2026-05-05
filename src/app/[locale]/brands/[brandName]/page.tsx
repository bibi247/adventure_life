import { notFound } from "next/navigation";
import { getBrandBySlug } from "@/data/brands";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShoppingCart } from "lucide-react";

interface Props {
  params: Promise<{
    brandName: string;
    locale: string;
  }>;
}

export default async function BrandDetailPage({ params }: Props) {
  const { brandName } = await params;
  const brand = getBrandBySlug(brandName);

  if (!brand) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Брендүүд рүү буцах
          </Link>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {brand.name}
              </h1>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <span>{brand.country}</span>
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                <span className="capitalize">{brand.category}</span>
              </div>
            </div>

            {brand.url && (
              <a
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Албан ёсны сайт
              </a>
            )}
          </div>

          <p className="mt-4 text-gray-600 max-w-3xl">{brand.description}</p>
        </div>
      </div>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Бүтээгдэхүүнүүд ({brand.products.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {brand.products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Product Image */}
              <div className="aspect-[4/3] relative bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">
                    {product.price}
                  </span>
                  <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                    Сагслах
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
