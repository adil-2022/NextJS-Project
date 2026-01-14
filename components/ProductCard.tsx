import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }: any) {
  return (
    <div className="flex items-center justify-between border rounded-lg p-4 bg-white hover:shadow-md transition">

      

      {/* Left: Text */}
      <div>
        <h1 className="font-semibold text-lg">{product.name}</h1>
        <p className="text-gray-500">${product.price}</p>

        <Link
          href={`/products/${product.id}`}
          className="inline-block mt-3 text-sm text-blue-600 hover:underline"
        >
          View Details
        </Link>
      </div>

      {/* Discount badge */}
      {product.discount > 0 && (
        <span className="relative top-2 left-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
          -{product.discount}%
        </span>
      )}

      {/* Right: Small Image */}
      <div className="ml-4 flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          width={80}
          height={80}
          className="rounded-lg object-cover"
        />
      </div>
    </div>
  );
}
